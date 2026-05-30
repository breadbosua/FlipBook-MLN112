import React, { createContext, useContext, useState, useEffect } from 'react';

export const themes = {
  latte: {
    name: 'Classic Latte',
    class: 'theme-latte',
    colors: {
      bg: '#FDFBF7',
      bgAlt: '#F5E6D3',
      bgMuted: '#F9F4EE',
      text: '#3E2723',
      muted: '#6D4C41',
      primary: '#C89B7B',
      primaryHover: '#B88A68',
      accent: '#B26644',
      border: '#EFEBE4',
      bookCover: '#B26644',
      bookInside: '#8D4B2D',
      bookBack: '#6D321A',
    }
  },
  matcha: {
    name: 'Matcha Latte',
    class: 'theme-matcha',
    colors: {
      bg: '#F7FDF9',
      bgAlt: '#E3F5E7',
      bgMuted: '#EEF9F1',
      text: '#233E2A',
      muted: '#416D4F',
      primary: '#7BC890',
      primaryHover: '#68B87C',
      accent: '#44B263',
      border: '#E4EFEB',
      bookCover: '#44B263',
      bookInside: '#2D8D46',
      bookBack: '#1A6D2E',
    }
  },
  strawberry: {
    name: 'Berry Latte',
    class: 'theme-strawberry',
    colors: {
      bg: '#FDF7F8',
      bgAlt: '#F5E3E7',
      bgMuted: '#F9EEF1',
      text: '#3E2328',
      muted: '#6D414B',
      primary: '#C87B8E',
      primaryHover: '#B8687B',
      accent: '#B2445B',
      border: '#EFE4E7',
      bookCover: '#B2445B',
      bookInside: '#8D2D40',
      bookBack: '#6D1A2A',
    }
  },
  taro: {
    name: 'Taro Latte',
    class: 'theme-taro',
    colors: {
      bg: '#F9F7FD',
      bgAlt: '#EBE3F5',
      bgMuted: '#F1EEF9',
      text: '#2B233E',
      muted: '#51416D',
      primary: '#9B7BC8',
      primaryHover: '#8A68B8',
      accent: '#7844B2',
      border: '#E9E4EF',
      bookCover: '#7844B2',
      bookInside: '#552D8D',
      bookBack: '#3B1A6D',
    }
  }
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState('latte');

  useEffect(() => {
    const savedTheme = localStorage.getItem('app-theme') || 'latte';
    setThemeId(savedTheme);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    // Xoá các class theme cũ
    Object.values(themes).forEach(t => root.classList.remove(t.class));
    // Thêm class theme mới
    root.classList.add(themes[themeId].class);
    localStorage.setItem('app-theme', themeId);
  }, [themeId]);

  return (
    <ThemeContext.Provider value={{ themeId, setThemeId, currentTheme: themes[themeId] }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
