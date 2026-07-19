import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { generateComplaintId, isDuplicateComplaint } from './utils';

export const createComplaint = async (complaintData) => {
  try {
    const complaintRef = collection(db, 'complaints');
    const docRef = await addDoc(complaintRef, {
      ...complaintData,
      complaintId: generateComplaintId(),
      status: 'submitted',
      timeline: [
        {
          stage: 'submitted',
          timestamp: Timestamp.now(),
          message: 'Complaint submitted successfully',
        },
      ],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });

    return docRef.id;
  } catch (error) {
    console.error('Create complaint error:', error);
    throw error;
  }
};

export const getComplaintById = async (complaintId) => {
  try {
    const docRef = doc(db, 'complaints', complaintId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error('Get complaint error:', error);
    throw error;
  }
};

export const getComplaintsByUser = async (userId) => {
  try {
    const q = query(
      collection(db, 'complaints'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Get user complaints error:', error);
    throw error;
  }
};

export const getRecentComplaints = async (limitCount = 10) => {
  try {
    const q = query(
      collection(db, 'complaints'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Get recent complaints error:', error);
    throw error;
  }
};

export const updateComplaintStatus = async (complaintId, newStatus, message = '') => {
  try {
    const complaintRef = doc(db, 'complaints', complaintId);
    const complaint = await getComplaintById(complaintId);

    const updatedTimeline = [
      ...complaint.timeline,
      {
        stage: newStatus,
        timestamp: Timestamp.now(),
        message: message || `Status updated to ${newStatus}`,
      },
    ];

    await updateDoc(complaintRef, {
      status: newStatus,
      timeline: updatedTimeline,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Update complaint status error:', error);
    throw error;
  }
};

export const assignComplaintToOfficer = async (complaintId, officerId, wardId) => {
  try {
    const complaintRef = doc(db, 'complaints', complaintId);
    await updateDoc(complaintRef, {
      assignedOfficer: officerId,
      assignedWard: wardId,
      status: 'assigned',
      updatedAt: Timestamp.now(),
    });

    await updateComplaintStatus(complaintId, 'assigned', 'Complaint assigned to officer');
  } catch (error) {
    console.error('Assign complaint error:', error);
    throw error;
  }
};

export const addAfterPhoto = async (complaintId, photoUrl, aiVerification) => {
  try {
    const complaintRef = doc(db, 'complaints', complaintId);
    await updateDoc(complaintRef, {
      afterPhoto: photoUrl,
      aiVerification,
      updatedAt: Timestamp.now(),
    });

    await updateComplaintStatus(complaintId, 'ai_verified', 'After photo verified by AI');
  } catch (error) {
    console.error('Add after photo error:', error);
    throw error;
  }
};

export const completeComplaint = async (complaintId) => {
  try {
    const complaintRef = doc(db, 'complaints', complaintId);
    const complaint = await getComplaintById(complaintId);

    const createdAt = complaint.createdAt.toDate();
    const completedAt = new Date();
    const resolutionTime = Math.round((completedAt - createdAt) / (1000 * 60 * 60)); // in hours

    await updateDoc(complaintRef, {
      status: 'completed',
      completedAt: Timestamp.now(),
      resolutionTime,
      updatedAt: Timestamp.now(),
    });

    await updateComplaintStatus(complaintId, 'completed', 'Complaint marked as completed');
  } catch (error) {
    console.error('Complete complaint error:', error);
    throw error;
  }
};

export const checkForDuplicates = async (latitude, longitude) => {
  try {
    const complaints = await getDocs(collection(db, 'complaints'));
    const allComplaints = complaints.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

    const isDuplicate = isDuplicateComplaint(latitude, longitude, allComplaints);
    return isDuplicate;
  } catch (error) {
    console.error('Check duplicates error:', error);
    throw error;
  }
};

export const getComplaintStats = async () => {
  try {
    const complaints = await getDocs(collection(db, 'complaints'));
    const allComplaints = complaints.docs.map((doc) => doc.data());

    const stats = {
      total: allComplaints.length,
      submitted: allComplaints.filter((c) => c.status === 'submitted').length,
      assigned: allComplaints.filter((c) => c.status === 'assigned').length,
      in_progress: allComplaints.filter((c) => c.status === 'in_progress').length,
      completed: allComplaints.filter((c) => c.status === 'completed').length,
      rejected: allComplaints.filter((c) => c.status === 'rejected').length,
    };

    // Calculate average resolution time
    const completedComplaints = allComplaints.filter((c) => c.resolutionTime);
    stats.avgResolutionTime =
      completedComplaints.length > 0
        ? Math.round(
            completedComplaints.reduce((acc, c) => acc + c.resolutionTime, 0) /
              completedComplaints.length
          )
        : 0;

    return stats;
  } catch (error) {
    console.error('Get complaint stats error:', error);
    throw error;
  }
};
