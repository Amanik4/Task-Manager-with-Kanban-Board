import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import Board from './Board';

const TaskManager = () => {
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load columns and tasks from Firebase
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'columns'), (snapshot) => {
      const columnsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      // Load tasks for each column
      const promises = columnsData.map(async (column) => {
        const tasksSnapshot = await getDocs(collection(db, 'columns', column.id, 'tasks'));
        return {
          ...column,
          tasks: tasksSnapshot.docs.map(taskDoc => ({
            id: taskDoc.id,
            ...taskDoc.data()
          }))
        };
      });
      
      Promise.all(promises).then(columnsWithTasks => {
        setColumns(columnsWithTasks);
        setLoading(false);
      });
    });

    return () => unsubscribe();
  }, []);

  const moveTask = async (taskId, newColumnId, sourceColumnId) => {
    try {
      // Find the task in the source column
      const sourceColumn = columns.find(col => col.id === sourceColumnId);
      const task = sourceColumn.tasks.find(t => t.id === taskId);
      
      if (!task) return;
      
      // Remove task from source column in Firestore
      await deleteDoc(doc(db, 'columns', sourceColumnId, 'tasks', taskId));
      
      // Add task to destination column in Firestore
      await addDoc(collection(db, 'columns', newColumnId, 'tasks'), task);
    } catch (error) {
      console.error('Error moving task:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="task-manager">
      <h1>Task Manager with Kanban Board</h1>
      <Board columns={columns} moveTask={moveTask} />
    </div>
  );
};

export default TaskManager;