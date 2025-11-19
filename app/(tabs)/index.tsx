
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase';
import AdminHomeScreen from '../adminHome';
import UserHomeScreen from '../userHome';

const HomePage = () => {
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const fetchUserRole = async () => {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserRole(docSnap.data().role);
        } else {
          // Assume default role if no document found
          setUserRole('user');
        }
      }
    };

    fetchUserRole();
  }, []);

  if (userRole === 'admin') {
    return <AdminHomeScreen />;
  } else if (userRole === 'user') {
    return <UserHomeScreen />;
  } else {
    // You can show a loading spinner here
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }
};

export default HomePage;
