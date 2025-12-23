
import { GoalType, Expert } from './types';

export const EXPERTS: Expert[] = [
  {
    id: 'e1',
    name: 'BS. Nguyễn Minh Tuấn',
    specialty: GoalType.WEIGHT_LOSS,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tuấn',
    description: 'Bác sĩ chuyên khoa dinh dưỡng with more than 12 years of experience in obesity treatment.'
  },
  {
    id: 'e2',
    name: 'ThS. Lê Hoàng Phương',
    specialty: GoalType.WEIGHT_GAIN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Phương',
    description: 'Expert in building sustainable weight gain menus and improving digestion.'
  },
  {
    id: 'e3',
    name: 'HLV. Phạm Thu Thảo',
    specialty: GoalType.MUSCLE_GAIN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thảo',
    description: 'Fitness coach, specialized in sports nutrition and muscle gain.'
  },
  {
    id: 'e4',
    name: 'BS. Đặng Hoàng Anh',
    specialty: GoalType.EAT_CLEAN,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anh',
    description: 'Healthy lifestyle expert, consulting on Eat Clean and Detox diets.'
  }
];

export const GOAL_LABELS: Record<GoalType, string> = {
  [GoalType.WEIGHT_LOSS]: 'Giảm cân',
  [GoalType.WEIGHT_GAIN]: 'Tăng cân',
  [GoalType.MUSCLE_GAIN]: 'Tăng cơ',
  [GoalType.EAT_CLEAN]: 'Eat Clean'
};

// Added DIET_DESCRIPTIONS to fix the error in Dashboard.tsx
export const DIET_DESCRIPTIONS: Record<GoalType, string> = {
  [GoalType.WEIGHT_LOSS]: 'Tập trung vào việc thâm hụt calo lành mạnh, tăng cường chất xơ và protein để duy trì cơ bắp trong khi giảm mỡ.',
  [GoalType.WEIGHT_GAIN]: 'Tăng lượng calo nạp vào một cách thông minh từ các nguồn thực phẩm giàu dinh dưỡng, kết hợp với các bữa phụ bổ dưỡng.',
  [GoalType.MUSCLE_GAIN]: 'Ưu tiên lượng protein cao để xây dựng mô cơ mới và carbohydrate phức hợp để cung cấp năng lượng cho các buổi tập cường độ cao.',
  [GoalType.EAT_CLEAN]: 'Lựa chọn thực phẩm tự nhiên, ít chế biến, loại bỏ đường tinh luyện và các chất bảo quản để cải thiện sức khỏe tổng thể.'
};

export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'
];

export const VIETNAM_PROVINCES = [
  'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Cần Thơ', 'Đà Nẵng', 'Đắk Lắk', 
  'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Nội', 'Hà Tĩnh', 'Hải Phòng', 
  'Hồ Chí Minh', 'Huế', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lạng Sơn', 'Lào Cai', 
  'Lâm Đồng', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 
  'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long'
];

export const VIETNAM_WARDS = [
  'Phường Sài Gòn', 'Phường Tân Định', 'Phường Bến Thành', 'Phường Cầu Ông Lãnh', 
  'Phường Bàn Cờ', 'Phường Xuân Hòa', 'Phường Nhiêu Lộc', 'Phường Xóm Chiếu', 
  'Phường Khánh Hội', 'Phường Vĩnh Hội', 'Phường Chợ Quán', 'Phường An Đông', 
  'Phường Chợ Lớn', 'Phường Bình Tây', 'Phường Bình Tiên', 'Phường Bình Phú', 
  'Phường Phú Lâm', 'Phường Tân Thuận', 'Phường Phú Thuận', 'Phường Tân Mỹ', 
  'Phường Tân Hưng', 'Phường Chánh Hưng', 'Phường Phú Định', 'Phường Bình Đông', 
  'Phường Diên Hồng', 'Phường Vườn Lài', 'Phường Hòa Hưng', 'Phường Minh Phụng', 
  'Phường Bình Thới', 'Phường Hòa Bình', 'Phường Phú Thọ', 'Phường Đông Hưng Thuận', 
  'Phường Trung Mỹ Tây', 'Phường Tân Thới Hiệp', 'Phường Thới An', 'Phường An Phú Đông', 
  'Phường An Lạc', 'Phường Bình Tân', 'Phường Tân Tạo', 'Phường Bình Trị Đông', 
  'Phường Bình Hưng Hòa', 'Phường Gia Định', 'Phường Bình Thạnh', 'Phường Bình Lợi Trung', 
  'Phường Thạnh Mỹ Tây', 'Phường Bình Quới', 'Phường Hạnh Thông', 'Phường An Nhơn', 
  'Phường Gò Vấp', 'Phường An Hội Đông', 'Phường Thông Tây Hội', 'Phường An Hội Tây', 
  'Phường Đức Nhuận', 'Phường Cầu Kiệu', 'Phường Phú Nhuận', 'Phường Tân Sơn Hòa', 
  'Phường Tân Sơn Nhất', 'Phường Tân Hòa', 'Phường Bảy Hiền', 'Phường Tân Bình', 
  'Phường Tân Sơn', 'Phường Tây Thạnh', 'Phường Tân Sơn Nhì', 'Phường Phú Thọ Hòa', 
  'Phường Tân Phú', 'Phường Phú Thạnh', 'Phường Hiệp Bình', 'Phường Thủ Đức', 
  'Phường Tam Bình', 'Phường Linh Xuân', 'Phường Tăng Nhơn Phú', 'Phường Long Bình', 
  'Phường Long Phước', 'Phường Long Trường', 'Phường Cát Lái', 'Phường Bình Trưng', 
  'Phường Phước Long', 'Phường An Khánh'
];
