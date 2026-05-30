import { useTheme, themes } from '../themeContext';
import { Palette } from 'lucide-react';

const ThemeSwitcher = () => {
  const { themeId, setThemeId } = useTheme();

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 text-theme-text hover:text-theme-primary transition-colors p-2 rounded-full hover:bg-theme-bg-alt">
        <Palette className="w-5 h-5" />
      </button>
      
      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden transform origin-top-right scale-95 group-hover:scale-100">
        <div className="p-2 flex flex-col gap-1">
          {Object.keys(themes).map(key => (
            <button
              key={key}
              onClick={() => setThemeId(key)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                themeId === key 
                  ? 'bg-gray-50 text-gray-900' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div 
                className="w-4 h-4 rounded-full border border-black/10"
                style={{ backgroundColor: themes[key].colors.bgAlt }}
              />
              {themes[key].name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThemeSwitcher;
