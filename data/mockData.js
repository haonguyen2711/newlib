export const mockBooks = [
  {
    id: '1',
    title: 'Lập trình React Native từ cơ bản đến nâng cao',
    author: 'Nguyễn Văn A',
    cover: 'https://via.placeholder.com/300x400?text=React+Native',
    rating: 4.5,
    description: 'Cuốn sách này sẽ hướng dẫn bạn từng bước để trở thành một lập trình viên React Native chuyên nghiệp. Bạn sẽ học cách xây dựng các ứng dụng di động đa nền tảng với hiệu suất cao và trải nghiệm người dùng tuyệt vời.',
    category: 'Lập trình',
    publisher: 'NXB Công nghệ',
    language: 'Tiếng Việt',
    format: 'PDF',
    pages: 320,
    publishedYear: 2023,
    fileUrl: 'https://example.com/document1.pdf',
    isVip: false,
    comments: [
      { id: '1', user: 'Người dùng 1', content: 'Sách rất hay, dễ hiểu', rating: 5 },
      { id: '2', user: 'Người dùng 2', content: 'Nội dung chi tiết, dễ áp dụng vào thực tế', rating: 4 },
    ],
  },
  // Thêm các sách khác...
];

export const mockBanners = [
  'https://via.placeholder.com/800x400?text=Khuyến+mãi+đặc+biệt',
  'https://via.placeholder.com/800x400?text=Sách+mới+ra+mắt',
  'https://via.placeholder.com/800x400?text=Combo+ưu+đãi',
];

export const mockCategories = [
  { id: '1', name: 'Lập trình', count: 120 },
  { id: '2', name: 'Khoa học', count: 85 },
  { id: '3', name: 'Kinh tế', count: 67 },
  { id: '4', name: 'Văn học', count: 92 },
  { id: '5', name: 'Ngoại ngữ', count: 54 },
  { id: '6', name: 'Kỹ năng sống', count: 78 },
  { id: '7', name: 'Thiết kế', count: 45 },
  { id: '8', name: 'Marketing', count: 63 },
];