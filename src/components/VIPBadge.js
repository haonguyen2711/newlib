import { StyleSheet, Text, View } from 'react-native';
const VIPBadge = ({ isVip, expiry }) => {
  if (!isVip) return null;
  return (
    <View style={styles.container}>
      <Text style={styles.text}>VIP</Text>
      {expiry && <Text style={styles.expiry}>Hết hạn: {expiry}</Text>}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e67e22',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
   expiry: {
    color: 'white',
    marginLeft: 5,
    fontSize: 12,
  },
});
export default VIPBadge;
