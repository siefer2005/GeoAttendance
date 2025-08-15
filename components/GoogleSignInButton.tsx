// import React from 'react';
// import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
// import { useGoogleAuth } from '../hooks/useGoogleAuth';

// export default function GoogleSignInButton() {
//   const { promptAsync, request } = useGoogleAuth();

//   return (
//     <TouchableOpacity
//       style={{
//         backgroundColor: '#4285F4',
//         padding: 14,
//         borderRadius: 8,
//         alignItems: 'center',
//         marginVertical: 10,
//         flexDirection: 'row',
//         justifyContent: 'center',
//       }}
//       onPress={() => promptAsync()}
//       disabled={!request}
//     >
//       {!request ? (
//         <ActivityIndicator color="#fff" />
//       ) : (
//         <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
//           Sign in with Google
//         </Text>
//       )}
//     </TouchableOpacity>
//   );
// }
