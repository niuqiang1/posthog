export interface Theme {
    id: string
    name: string
    dark?: boolean
    sidebarStyle?: React.CSSProperties
    mainStyle?: React.CSSProperties
    boxStyle?: React.CSSProperties
}

export const themes: Theme[] = [
    {
        id: 'bleachedTom',
        name: 'Hi, My name is Tom, and I am the light.',
        dark: false,
        sidebarStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
        mainStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
        boxStyle: {
            background: 'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
    },
    {
        id: 'developers',
        name: 'Developers, Developers, Developers, Developers',
        dark: false,
        sidebarStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
        mainStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
        boxStyle: {
            background: 'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
    },
    {
        id: 'livelaughhog',
        name: 'Live, Laugh, Hog',
        dark: false,
        sidebarStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
        mainStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
        boxStyle: {
            background: 'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
    },
    {
        id: 'herisson',
        name: 'Live, Laugh, Hog',
        dark: false,
        mainStyle: {
            background:
                'linear-gradient(rgba(255,255,255,0.5),rgba(255,255,255,0.5))',
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'repeat',
        },
        boxStyle: {
            background: 'linear-gradient(rgba(255,255,255,0.7),rgba(255,255,255,0.7))',
        },
    },
]
