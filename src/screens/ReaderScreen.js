import { Ionicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Pdf from 'react-native-pdf';
import { useTheme } from '../context/ThemeContext';

const ReaderScreen = ({ route, navigation }) => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const { document } = route.params;
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const pdfRef = useRef(null);

  const toggleControls = () => {
    setShowControls(!showControls);
  };

  const goToPreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      pdfRef.current?.setPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
      pdfRef.current?.setPage(currentPage + 1);
    }
  };

  const renderWatermark = () => {
    if (document.isVip) return null;
    
    return (
      <View style={styles.watermarkContainer}>
        <Text style={styles.watermarkText}>Thư viện Code - Bản xem thử</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.fullScreenButton} 
        activeOpacity={1}
        onPress={toggleControls}
      >
        <Pdf
          ref={pdfRef}
          source={{ uri: document.fileUrl }}
          style={styles.pdf}
          onLoadComplete={(numberOfPages) => {
            setTotalPages(numberOfPages);
          }}
          onPageChanged={(page) => {
            setCurrentPage(page);
          }}
          enablePaging={true}
          fitPolicy={0}
        />
        
        {renderWatermark()}
      </TouchableOpacity>

      {showControls && (
        <>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.title} numberOfLines={1}>{document.title}</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.footer}>
            <TouchableOpacity onPress={goToPreviousPage} disabled={currentPage === 0}>
              <Ionicons 
                name="chevron-back" 
                size={32} 
                color={currentPage === 0 ? theme.colors.textSecondary : 'white'} 
              />
            </TouchableOpacity>
            
            <Text style={styles.pageInfo}>{currentPage + 1} / {totalPages}</Text>
            
            <TouchableOpacity onPress={goToNextPage} disabled={currentPage === totalPages - 1}>
              <Ionicons 
                name="chevron-forward" 
                size={32} 
                color={currentPage === totalPages - 1 ? theme.colors.textSecondary : 'white'} 
              />
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const createStyles = (theme) => {
  const { width, height } = Dimensions.get('window');
  
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
    },
    fullScreenButton: {
      flex: 1,
      backgroundColor: '#000',
    },
    pdf: {
      flex: 1,
      width,
      height,
    },
    header: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: theme.spacing.md,
      paddingTop: theme.spacing.lg,
    },
    backButton: {
      padding: 5,
    },
    title: {
      flex: 1,
      color: 'white',
      fontSize: theme.fontSize.medium,
      textAlign: 'center',
      marginHorizontal: theme.spacing.md,
    },
    footer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0,0,0,0.7)',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    pageInfo: {
      color: 'white',
      fontSize: theme.fontSize.medium,
    },
    watermarkContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      pointerEvents: 'none',
    },
    watermarkText: {
      transform: [{ rotate: '-45deg' }],
      fontSize: 32,
      color: 'rgba(255,255,255,0.1)',
      fontWeight: 'bold',
    },
  });
};

export default ReaderScreen;