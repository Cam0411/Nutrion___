
import { UserProfile, Booking } from "../types";

// Thay URL này bằng URL Web App bạn nhận được từ Google Apps Script
const APPS_SCRIPT_URL = ""; 

export const syncToCloud = async (action: 'saveProfile' | 'saveBooking', payload: any) => {
  if (!APPS_SCRIPT_URL) {
    console.warn("Chưa cấu hình APPS_SCRIPT_URL. Dữ liệu chỉ lưu cục bộ.");
    return;
  }

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script yêu cầu no-cors hoặc xử lý redirect
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ action, payload }),
    });
    return { status: 'sent' };
  } catch (error) {
    console.error("Lỗi đồng bộ Cloud:", error);
    throw error;
  }
};
