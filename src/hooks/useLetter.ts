import { useState } from 'react';
import { LetterData, initialLetterData } from '../types';

export function useLetter() {
    const [letter, setLetter] = useState<LetterData>(initialLetterData);

    const updateLetter = <K extends keyof LetterData>(key: K, value: LetterData[K]) => {
        setLetter(prev => ({ ...prev, [key]: value }));
    };

    return {
        letter,
        updateLetter,
    };
}
