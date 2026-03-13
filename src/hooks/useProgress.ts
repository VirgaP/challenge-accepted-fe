import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  Timestamp,
  orderBy,
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import { Progress } from '@/types';

export const useProgress = (
  challengeId: string | undefined,
  goalId?: string,
  userId?: string
) => {
  const [progress, setProgress] = useState<Progress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!challengeId) {
      setProgress([]);
      setLoading(false);
      return;
    }

    fetchProgress();
  }, [challengeId, goalId, userId]);

  const fetchProgress = async () => {
    if (!challengeId) return;

    try {
      setLoading(true);
      setError(null);

      let progressQuery = query(
        collection(db, 'challenges', challengeId, 'progress'),
        orderBy('loggedAt', 'desc')
      );

      // Filter by goal if provided
      if (goalId) {
        progressQuery = query(
          collection(db, 'challenges', challengeId, 'progress'),
          where('goalId', '==', goalId),
          orderBy('loggedAt', 'desc')
        );
      }

      // Filter by user if provided
      if (userId && !goalId) {
        progressQuery = query(
          collection(db, 'challenges', challengeId, 'progress'),
          where('userId', '==', userId),
          orderBy('loggedAt', 'desc')
        );
      }

      // Filter by both goal and user if both provided
      if (goalId && userId) {
        progressQuery = query(
          collection(db, 'challenges', challengeId, 'progress'),
          where('goalId', '==', goalId),
          where('userId', '==', userId),
          orderBy('loggedAt', 'desc')
        );
      }

      const snapshot = await getDocs(progressQuery);

      const progressData: Progress[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          challengeId,
          goalId: data.goalId,
          userId: data.userId,
          value: data.value,
          note: data.note,
          loggedAt: data.loggedAt?.toDate() || new Date(),
        };
      });

      setProgress(progressData);
    } catch (err) {
      console.error('Error fetching progress:', err);
      setError('Failed to load progress');
    } finally {
      setLoading(false);
    }
  };

  const logProgress = async (
    goalId: string,
    userId: string,
    value: number,
    note?: string,
    loggedAt?: Date
  ): Promise<string> => {
    if (!challengeId) throw new Error('Challenge ID is required');

    // Prevent logging future dates
    const logDate = loggedAt || new Date();
    if (logDate > new Date()) {
      throw new Error('Cannot log progress for future dates');
    }

    try {
      const progressData = {
        goalId,
        userId,
        value,
        note: note || null,
        loggedAt: Timestamp.fromDate(logDate),
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(
        collection(db, 'challenges', challengeId, 'progress'),
        progressData
      );

      await fetchProgress();
      return docRef.id;
    } catch (err) {
      console.error('Error logging progress:', err);
      throw new Error('Failed to log progress');
    }
  };

  const updateProgress = async (
    progressId: string,
    updates: Partial<Progress>
  ): Promise<void> => {
    if (!challengeId) throw new Error('Challenge ID is required');

    try {
      const progressRef = doc(
        db,
        'challenges',
        challengeId,
        'progress',
        progressId
      );

      const updateData: any = { ...updates };
      if (updates.loggedAt) {
        // Prevent updating to future dates
        if (updates.loggedAt > new Date()) {
          throw new Error('Cannot set progress date to future');
        }
        updateData.loggedAt = Timestamp.fromDate(updates.loggedAt);
      }

      await updateDoc(progressRef, updateData);
      await fetchProgress();
    } catch (err) {
      console.error('Error updating progress:', err);
      throw err;
    }
  };

  const deleteProgress = async (progressId: string): Promise<void> => {
    if (!challengeId) throw new Error('Challenge ID is required');

    try {
      const progressRef = doc(
        db,
        'challenges',
        challengeId,
        'progress',
        progressId
      );
      await deleteDoc(progressRef);
      await fetchProgress();
    } catch (err) {
      console.error('Error deleting progress:', err);
      throw err;
    }
  };

  const getTotalProgress = (goalId?: string, userId?: string): number => {
    let filteredProgress = progress;

    if (goalId) {
      filteredProgress = filteredProgress.filter((p) => p.goalId === goalId);
    }

    if (userId) {
      filteredProgress = filteredProgress.filter((p) => p.userId === userId);
    }

    return filteredProgress.reduce((sum, p) => sum + p.value, 0);
  };

  return {
    progress,
    loading,
    error,
    logProgress,
    updateProgress,
    deleteProgress,
    getTotalProgress,
    refetch: fetchProgress,
  };
};

// Made with Bob
