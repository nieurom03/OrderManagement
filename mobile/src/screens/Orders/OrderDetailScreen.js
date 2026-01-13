import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useRoute, useNavigation } from '@react-navigation/native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import {
  getOrderDetailRequest,
  acceptOrderRequest,
  completeOrderRequest,
  clearCurrentOrder,
} from '../../redux/slices/orderSlice';
import { COLORS } from '../../theme/colors';

export default function OrderDetailScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();
  const { orderId } = route.params;
  const { currentOrder, loading } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(getOrderDetailRequest(orderId));

    return () => {
      dispatch(clearCurrentOrder());
    };
  }, [orderId]);

  const handleAcceptOrder = () => {
    Alert.alert(
      'Accept Order',
      'Are you sure you want to accept this order?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Accept',
          onPress: () => {
            dispatch(acceptOrderRequest(orderId));
            Alert.alert('Success', 'Order accepted successfully');
          },
        },
      ]
    );
  };

  const handleCompleteOrder = () => {
    Alert.alert(
      'Complete Order',
      'Are you sure you want to mark this order as completed?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Complete',
          onPress: () => {
            dispatch(completeOrderRequest({ 
              orderId, 
              data: { notes: 'Delivered successfully' } 
            }));
            Alert.alert('Success', 'Order completed successfully', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'assigned':
        return COLORS.assigned;
      case 'in_progress':
        return COLORS.in_progress;
      case 'completed':
        return COLORS.completed;
      case 'cancelled':
        return COLORS.cancelled;
      default:
        return COLORS.gray;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'assigned':
        return 'Assigned';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      default:
        return status;
    }
  };

  if (loading || !currentOrder) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // Parse coordinates for map
  const pickupCoords = {
    latitude: currentOrder.pickupLat || 10.8231,
    longitude: currentOrder.pickupLng || 106.6297,
  };

  const deliveryCoords = {
    latitude: currentOrder.deliveryLat || 10.7769,
    longitude: currentOrder.deliveryLng || 106.7009,
  };

  const mapRegion = {
    latitude: (pickupCoords.latitude + deliveryCoords.latitude) / 2,
    longitude: (pickupCoords.longitude + deliveryCoords.longitude) / 2,
    latitudeDelta: Math.abs(pickupCoords.latitude - deliveryCoords.latitude) * 2 || 0.1,
    longitudeDelta: Math.abs(pickupCoords.longitude - deliveryCoords.longitude) * 2 || 0.1,
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        {/* Status Badge */}
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(currentOrder.status) }]}>
            <Text style={styles.statusText}>{getStatusLabel(currentOrder.status)}</Text>
          </View>
        </View>

        {/* Order Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Information</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>Order ID:</Text>
              <Text style={styles.value}>#{currentOrder.id}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text style={styles.label}>Customer:</Text>
              <Text style={styles.value}>{currentOrder.customerName}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text style={styles.label}>Phone:</Text>
              <Text style={styles.value}>{currentOrder.customerPhone || 'N/A'}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.row}>
              <Text style={styles.label}>Amount:</Text>
              <Text style={[styles.value, styles.amount]}>
                ${currentOrder.totalAmount?.toFixed(2) || '0.00'}
              </Text>
            </View>
          </View>
        </View>

        {/* Addresses */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Route</Text>
          <View style={styles.card}>
            <View style={styles.addressRow}>
              <Text style={styles.addressIcon}>📍</Text>
              <View style={styles.addressContent}>
                <Text style={styles.addressLabel}>Pickup Location</Text>
                <Text style={styles.addressText}>{currentOrder.pickupAddress}</Text>
              </View>
            </View>

            <View style={styles.routeLine} />

            <View style={styles.addressRow}>
              <Text style={styles.addressIcon}>🎯</Text>
              <View style={styles.addressContent}>
                <Text style={styles.addressLabel}>Delivery Location</Text>
                <Text style={styles.addressText}>{currentOrder.deliveryAddress}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Map */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Map View</Text>
          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              initialRegion={mapRegion}
            >
              <Marker
                coordinate={pickupCoords}
                title="Pickup"
                description={currentOrder.pickupAddress}
                pinColor={COLORS.primary}
              />
              <Marker
                coordinate={deliveryCoords}
                title="Delivery"
                description={currentOrder.deliveryAddress}
                pinColor={COLORS.success}
              />
              <Polyline
                coordinates={[pickupCoords, deliveryCoords]}
                strokeColor={COLORS.primary}
                strokeWidth={3}
              />
            </MapView>
          </View>
        </View>

        {/* Notes */}
        {currentOrder.notes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notes</Text>
            <View style={styles.card}>
              <Text style={styles.notesText}>{currentOrder.notes}</Text>
            </View>
          </View>
        )}

        {/* Timestamps */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Timeline</Text>
          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>Created:</Text>
              <Text style={styles.value}>
                {new Date(currentOrder.createdAt).toLocaleString()}
              </Text>
            </View>
            {currentOrder.acceptedAt && (
              <>
                <View style={styles.divider} />
                <View style={styles.row}>
                  <Text style={styles.label}>Accepted:</Text>
                  <Text style={styles.value}>
                    {new Date(currentOrder.acceptedAt).toLocaleString()}
                  </Text>
                </View>
              </>
            )}
            {currentOrder.completedAt && (
              <>
                <View style={styles.divider} />
                <View style={styles.row}>
                  <Text style={styles.label}>Completed:</Text>
                  <Text style={styles.value}>
                    {new Date(currentOrder.completedAt).toLocaleString()}
                  </Text>
                </View>
              </>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        {currentOrder.status === 'assigned' && (
          <TouchableOpacity style={styles.acceptButton} onPress={handleAcceptOrder}>
            <Text style={styles.buttonText}>Accept Order</Text>
          </TouchableOpacity>
        )}

        {currentOrder.status === 'in_progress' && (
          <TouchableOpacity style={styles.completeButton} onPress={handleCompleteOrder}>
            <Text style={styles.buttonText}>Complete Order</Text>
          </TouchableOpacity>
        )}

        {currentOrder.status === 'completed' && (
          <View style={styles.completedBanner}>
            <Text style={styles.completedText}>✅ Order Completed</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  statusContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  statusBadge: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  section: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  amount: {
    fontSize: 18,
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  addressIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  addressContent: {
    flex: 1,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 20,
  },
  routeLine: {
    width: 2,
    height: 24,
    backgroundColor: COLORS.border,
    marginLeft: 11,
    marginVertical: 8,
  },
  mapContainer: {
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  map: {
    flex: 1,
  },
  notesText: {
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
  actionContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  acceptButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  completeButton: {
    backgroundColor: COLORS.success,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  completedBanner: {
    backgroundColor: COLORS.success,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  completedText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

