// أنواع الأكشنات
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';

// دوال الأكشنات (Action Creators)
export const increment = () => {
  return { type: INCREMENT };
};

export const decrement = () => {
  return { type: DECREMENT };
};
