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
} from 'firebase/firestore';
import { db } from '@/config/firebase';
import { Goal, GoalFrequency } from '@/types';

export const useGoals = (challengeId: string | undefined) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!challengeId) {
      setGoals([]);
      setLoading(false);
      return;
    }

    fetchGoals();
  }, [challengeId]);

  const fetchGoals = async () => {
    if (!challengeId) return;

    try {
      setLoading(true);
      setError(null);

      const goalsQuery = query(
        collection(db, 'challenges', challengeId, 'goals')
      );
      const snapshot = await getDocs(goalsQuery);

      const goalsData: Goal[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          challengeId,
          title: data.title,
          description: data.description,
          targetValue: data.targetValue,
          unit: data.unit,
          frequency: data.frequency,
          dueDate: data.dueDate?.toDate(),
          calendarEventId: data.calendarEventId,
          createdAt: data.createdAt?.toDate() || new Date(),
        };
      });

      setGoals(goalsData);
    } catch (err) {
      console.error('Error fetching goals:', err);
      setError('Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  const createGoal = async (
    title: string,
    description: string,
    targetValue: number,
    unit: string,
    frequency: GoalFrequency,
    dueDate?: Date,
    calendarEventId?: string
  ): Promise<string> => {
    if (!challengeId) throw new Error('Challenge ID is required');

    try {
      const goalData = {
        title,
        description,
        targetValue,
        unit,
        frequency,
        dueDate: dueDate ? Timestamp.fromDate(dueDate) : null,
        calendarEventId: calendarEventId || null,
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(
        collection(db, 'challenges', challengeId, 'goals'),
        goalData
      );

      await fetchGoals();
      return docRef.id;
    } catch (err) {
      console.error('Error creating goal:', err);
      throw new Error('Failed to create goal');
    }
  };

  const updateGoal = async (
    goalId: string,
    updates: Partial<Goal>
  ): Promise<void> => {
    if (!challengeId) throw new Error('Challenge ID is required');

    try {
      const goalRef = doc(db, 'challenges', challengeId, 'goals', goalId);
      
      const updateData: any = { ...updates };
      if (updates.dueDate) {
        updateData.dueDate = Timestamp.fromDate(updates.dueDate);
      }

      await updateDoc(goalRef, updateData);
      await fetchGoals();
    } catch (err) {
      console.error('Error updating goal:', err);
      throw err;
    }
  };

  const deleteGoal = async (goalId: string): Promise<void> => {
    if (!challengeId) throw new Error('Challenge ID is required');

    try {
      const goalRef = doc(db, 'challenges', challengeId, 'goals', goalId);
      await deleteDoc(goalRef);
      await fetchGoals();
    } catch (err) {
      console.error('Error deleting goal:', err);
      throw err;
    }
  };

  return {
    goals,
    loading,
    error,
    createGoal,
    updateGoal,
    deleteGoal,
    refetch: fetchGoals,
  };
};

// Made with Bob
