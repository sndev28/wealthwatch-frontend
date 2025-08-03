import z from 'zod';
import { Goal, GoalAllocation } from '@/lib/types';
import { newGoalSchema } from '@/lib/schemas';
import { getRunEnv, RUN_ENV, adapter, logger } from '@/adapters';

type NewGoal = z.infer<typeof newGoalSchema>;

export const getGoals = async (): Promise<Goal[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.getGoals();
        return result.data?.map(goal => ({
          id: goal.id,
          title: goal.title,
          description: goal.description,
          targetAmount: goal.target_amount,
          currentAmount: 0, // Would need to calculate from holdings
          achievedAmount: 0, // Would need to calculate from holdings
          isAchieved: goal.is_achieved,
          yearlyTarget: goal.target_amount, // Assuming yearly target
          yearlyContribution: 0, // Would need to calculate
          goalType: 'NEEDS', // Default goal type
          allocations: [], // Would need to fetch separately
          progressPercent: 0, // Would need to calculate
        })) || [];
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching goals.');
    throw error;
  }
};

export const createGoal = async (goal: NewGoal): Promise<Goal> => {
  const newGoal = {
    ...goal,
    yearlyContribution: 0,
    goalType: 'NEEDS',
    isAchieved: false,
  };
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.createGoal({
          title: newGoal.title,
          description: newGoal.description,
          target_amount: newGoal.targetAmount,
          is_achieved: newGoal.isAchieved,
        });
        return {
          id: result.id,
          title: result.title,
          description: result.description,
          targetAmount: result.target_amount,
          currentAmount: 0,
          achievedAmount: 0,
          isAchieved: result.is_achieved,
          yearlyTarget: result.target_amount,
          yearlyContribution: 0,
          goalType: 'NEEDS',
          allocations: [],
          progressPercent: 0,
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error creating goal.');
    throw error;
  }
};

export const updateGoal = async (goal: Goal): Promise<Goal> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        const result = await adapter.updateGoal(goal.id, {
          title: goal.title,
          description: goal.description,
          target_amount: goal.targetAmount,
          is_achieved: goal.isAchieved,
        });
        return {
          id: result.id,
          title: result.title,
          description: result.description,
          targetAmount: result.target_amount,
          currentAmount: goal.currentAmount,
          achievedAmount: goal.achievedAmount,
          isAchieved: result.is_achieved,
          yearlyTarget: result.target_amount,
          yearlyContribution: goal.yearlyContribution,
          goalType: goal.goalType,
          allocations: goal.allocations,
          progressPercent: goal.progressPercent,
        };
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error updating goal.');
    throw error;
  }
};

export const deleteGoal = async (goalId: string): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        await adapter.deleteGoal(goalId);
        return;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error deleting goal.');
    throw error;
  }
};

export const updateGoalsAllocations = async (allocations: GoalAllocation[]): Promise<void> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // For now, we'll just log this as goal allocations are not fully implemented in the backend
        logger.info('Goal allocations update not implemented in web version yet');
        return;
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error saving goals allocations.');
    throw error;
  }
};

export const getGoalsAllocation = async (): Promise<GoalAllocation[]> => {
  try {
    switch (getRunEnv()) {
      case RUN_ENV.BROWSER:
        // For now, return empty array as goal allocations are not fully implemented in the backend
        return [];
      default:
        throw new Error(`Unsupported environment`);
    }
  } catch (error) {
    logger.error('Error fetching goals allocations.');
    throw error;
  }
};