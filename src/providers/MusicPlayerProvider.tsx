import React, { createContext, useContext, ReactNode } from 'react';

type MusicPlayerProps = {
	value: string,
}

const MusicPlayerContext = createContext<MusicPlayerProps>({} as MusicPlayerProps);

export const useMusicPlayer = (): MusicPlayerProps => {
	return useContext(MusicPlayerContext);
};

export const MusicPlayerProvider = ({ children }: { children: ReactNode }) => {
	return (
		<MusicPlayerContext.Provider value={ { value: '' } }>
			{children}
		</MusicPlayerContext.Provider>
	);
};