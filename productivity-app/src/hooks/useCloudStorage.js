import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export function useCloudStorage(documentKey, initialValue) {
  const [value, setValue] = useState(initialValue);

  // 1. Listen for real-time changes from the Cloud
  useEffect(() => {
    // We store all data in a master collection called 'user_data'
    const docRef = doc(db, 'user_data', documentKey);
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setValue(docSnap.data().value);
      } else {
        // If this is the first time, create the document with initial values
        setDoc(docRef, { value: initialValue });
      }
    });

    return () => unsubscribe();
  }, [documentKey]);

  // 2. Function to update data locally AND push to the Cloud
  const setValueToCloud = async (newValue) => {
    try {
      // Support standard updates or functional updates (prev => prev + 1)
      const valueToStore = newValue instanceof Function ? newValue(value) : newValue;
      
      // Update local state instantly for a snappy UI
      setValue(valueToStore);
      
      // Silently push the new data to Firebase in the background
      await setDoc(doc(db, 'user_data', documentKey), { value: valueToStore });
    } catch (error) {
      console.error("Error writing to cloud:", error);
    }
  };

  return [value, setValueToCloud];
}