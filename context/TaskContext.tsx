import React, { createContext, useContext, useState, ReactNode } from 'react';
import Data from '@/constants/Data';

interface Task {
  id: string;
  title: string;
  time: string;
  description: string;
  icon: string;
  tags: string[];
  collaborators: string[];
}

interface TaskContextType {
  tasks: Task[];
  updateTask: (updatedTask: Task) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>(Data.tasks);

  const updateTask = (updatedTask: Task) => {
    setTasks((prevTasks) => 
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  return (
    <TaskContext.Provider value={{ tasks, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};
