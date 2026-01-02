import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import MainMenu from './MainMenu';
import styles from './Header.module.css';

function Header() {
    const location = useLocation();
    // 현재 경로가 '/shop'인지 확인
    const isShopPage = location.pathname === '/shop';

    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isMainMenuOpen, setIsMainMenuOpen] = useState(false);

    const toggleFilterMenu = () => {
        setIsFilterOpen(!isFilterOpen);
    };
    const toggleMainMenu = () => {
        setIsMainMenuOpen(!isMainMenuOpen);
    };

    return (
        <>

            <header className={`${styles.header} ${isShopPage ? styles.orange : ''}`} style={{ zIndex: 2000 }}>
                <nav className={styles.nav}>
                    {/* 1. 왼쪽 메뉴 (SHOP 혹은 FILTER) */}
                    {isShopPage ? (
                        <span className={styles.menu} onClick={toggleFilterMenu} style={{ cursor: 'pointer' }}>{isFilterOpen ? 'CLOSE' : 'FILTER'}</span>
                    ) : (
                        <Link to="/shop" className={styles.menu}>SHOP</Link>
                    )}

                    {/* 2. 로고 (클릭 시 홈으로) */}
                    <Link to="/" className={styles.logo}><img src="/img/web_logo_white.svg" alt="bonnie" className={styles.logoImg} /></Link>

                    {/* 3. 오른쪽 메뉴 (INFO 혹은 MENU) */}
                    {isShopPage ? (
                        <span className={styles.menu} onClick={toggleMainMenu} style={{ cursor: 'pointer' }}>{isMainMenuOpen ? 'CLOSE' : 'MENU'}</span>

                    ) : (
                        <Link to="/about" className={styles.menu}>INFO</Link>
                    )}

                </nav>
            </header>
            {/* 필터 메뉴 컴포넌트 추가 */}


            <MainMenu
                isOpen={isFilterOpen || isMainMenuOpen}
                mode={isFilterOpen ? 'filter' : 'menu'}
                onClose={() => { setIsFilterOpen(false); setIsMainMenuOpen(false); }}
            />
        </>
    );
}

export default Header;