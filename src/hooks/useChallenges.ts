import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import { Challenge, ChallengeStatus, ChallengeType } from '@/types';
import { generateInviteCode } from '@/utils/helpers';

export const useChallenges = (userId: string | undefined) => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setChallenges([]);
      setLoading(false);
      return;
    }

    fetchChallenges();
  }, [userId]);

  const fetchChallenges = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);

      // Get challenges where user is the creator
      const createdQuery = query(
        collection(db, 'challenges'),
        where('createdBy', '==', userId)
      );
      const createdSnapshot = await getDocs(createdQuery);

      // Get challenges where user is a participant
      const participantsQuery = query(
        collection(db, 'challenges'),
        where(`participants.${userId}`, '!=', null)
      );
      const participantsSnapshot = await getDocs(participantsQuery);

      const challengesMap = new Map<string, Challenge>();

      // Process created challenges
      createdSnapshot.forEach((doc) => {
        const data = doc.data();
        challengesMap.set(doc.id, {
          id: doc.id,
          title: data.title,
          description: data.description,
          createdBy: data.createdBy,
          createdAt: data.createdAt?.toDate() || new Date(),
          startDate: data.startDate?.toDate(),
          endDate: data.endDate?.toDate(),
          status: data.status,
          type: data.type,
          inviteCode: data.inviteCode,
          prize: data.prize,
        });
      });

      // Process participant challenges
      participantsSnapshot.forEach((doc) => {
        if (!challengesMap.has(doc.id)) {
          const data = doc.data();
          challengesMap.set(doc.id, {
            id: doc.id,
            title: data.title,
            description: data.description,
            createdBy: data.createdBy,
            createdAt: data.createdAt?.toDate() || new Date(),
            startDate: data.startDate?.toDate(),
            endDate: data.endDate?.toDate(),
            status: data.status,
            type: data.type,
            inviteCode: data.inviteCode,
            prize: data.prize,
          });
        }
      });

      setChallenges(Array.from(challengesMap.values()));
    } catch (err) {
      console.error('Error fetching challenges:', err);
      setError('Failed to load challenges');
    } finally {
      setLoading(false);
    }
  };

  const createChallenge = async (
    title: string,
    description: string,
    type: ChallengeType,
    startDate?: Date,
    endDate?: Date,
    prize?: string
  ): Promise<string> => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const challengeData = {
        title,
        description,
        createdBy: userId,
        createdAt: serverTimestamp(),
        startDate: startDate ? Timestamp.fromDate(startDate) : null,
        endDate: endDate ? Timestamp.fromDate(endDate) : null,
        status: 'active' as ChallengeStatus,
        type,
        inviteCode: type === 'group' ? generateInviteCode() : null,
        prize: prize || null,
      };

      const docRef = await addDoc(collection(db, 'challenges'), challengeData);

      // Add creator as participant
      await updateDoc(doc(db, 'challenges', docRef.id), {
        [`participants.${userId}`]: {
          joinedAt: serverTimestamp(),
          notificationsEnabled: true,
        },
      });

      await fetchChallenges();
      return docRef.id;
    } catch (err) {
      console.error('Error creating challenge:', err);
      throw new Error('Failed to create challenge');
    }
  };

  const updateChallenge = async (
    challengeId: string,
    updates: Partial<Challenge>
  ): Promise<void> => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const challengeRef = doc(db, 'challenges', challengeId);
      const challengeSnap = await getDoc(challengeRef);

      if (!challengeSnap.exists()) {
        throw new Error('Challenge not found');
      }

      if (challengeSnap.data().createdBy !== userId) {
        throw new Error('Not authorized to update this challenge');
      }

      const updateData: any = { ...updates };
      if (updates.startDate) {
        updateData.startDate = Timestamp.fromDate(updates.startDate);
      }
      if (updates.endDate) {
        updateData.endDate = Timestamp.fromDate(updates.endDate);
      }

      await updateDoc(challengeRef, updateData);
      await fetchChallenges();
    } catch (err) {
      console.error('Error updating challenge:', err);
      throw err;
    }
  };

  const deleteChallenge = async (challengeId: string): Promise<void> => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const challengeRef = doc(db, 'challenges', challengeId);
      const challengeSnap = await getDoc(challengeRef);

      if (!challengeSnap.exists()) {
        throw new Error('Challenge not found');
      }

      if (challengeSnap.data().createdBy !== userId) {
        throw new Error('Not authorized to delete this challenge');
      }

      await deleteDoc(challengeRef);
      await fetchChallenges();
    } catch (err) {
      console.error('Error deleting challenge:', err);
      throw err;
    }
  };

  const joinChallenge = async (inviteCode: string): Promise<void> => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const challengesQuery = query(
        collection(db, 'challenges'),
        where('inviteCode', '==', inviteCode)
      );
      const snapshot = await getDocs(challengesQuery);

      if (snapshot.empty) {
        throw new Error('Invalid invite code');
      }

      const challengeDoc = snapshot.docs[0];
      await updateDoc(doc(db, 'challenges', challengeDoc.id), {
        [`participants.${userId}`]: {
          joinedAt: serverTimestamp(),
          notificationsEnabled: true,
        },
      });

      await fetchChallenges();
    } catch (err) {
      console.error('Error joining challenge:', err);
      throw err;
    }
  };

  return {
    challenges,
    loading,
    error,
    createChallenge,
    updateChallenge,
    deleteChallenge,
    joinChallenge,
    refetch: fetchChallenges,
  };
};

// Made with Bob
