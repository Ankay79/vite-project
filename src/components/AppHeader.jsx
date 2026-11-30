import { useState, useRef, useEffect } from 'react'

export default function AppHeader({ title = 'Чаты' }) {
    const [searchOpen, setSearchOpen] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const headerRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (!headerRef.current) return
            if (headerRef.current.contains(e.target)) return

            setSearchOpen(false)
            setMenuOpen(false)
        }

        if (searchOpen || menuOpen) {
            document.addEventListener('mousedown', handleClickOutside)
            return () => document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [searchOpen, menuOpen])

    return (
        <header className="app-header" ref={headerRef}>
            <button
                className="burger-btn"
                onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false) }}
                aria-label="Меню"
            >
                <span className="burger-line" />
                <span className="burger-line" />
                <span className="burger-line" />
            </button>

            <h1 className="app-title">{title}</h1>

            <button
                className="search-btn"
                onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false) }}
                aria-label="Поиск"
            >
                🔍
            </button>

            {searchOpen && (
                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Поиск чатов..."
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}

            {menuOpen && (
                <nav className="burger-menu" onClick={(e) => e.stopPropagation()}>
                    <a href="/main">Главная</a>
                    <a href="/profile">Профиль</a>
                    <a href="/contacts">Контакты</a>
                    <a href="/music">Музыка</a>
                    <a href="/mydocs">Документы</a>
                    <a href="/maps">Карты</a>
                </nav>
            )}
        </header>
    )
}
