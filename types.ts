export interface Letter {
    id: string;
    recipient: string;
    date: string;
    preview: string;
    content: string;
    status: 'draft' | 'ready';
    icon: string;
}

export type ThemeType = 'default' | 'positive' | 'calm' | 'loving';
export type TypographyType = 'Serif' | 'Sans' | 'Script';

export interface AppContextType {
    theme: ThemeType;
    setTheme: (theme: ThemeType) => void;
    typography: TypographyType;
    setTypography: (typography: TypographyType) => void;
    isCheckedIn: boolean;
    checkIn: () => void;
    letters: Letter[];
    addLetter: (letter: Letter) => void;
    user: {
        name: string;
        email: string;
    };
}