import { useState, useEffect } from 'react'; // useEffect 추가
import styles from './MainMenu.module.css';

function MainMenu({ isOpen, mode: incomingMode, onClose }) {
    // 내부 상태로 현재 모드를 관리하여 닫힐 때 내용이 바뀌지 않게 고정
    const [displayMode, setDisplayMode] = useState(incomingMode);

    useEffect(() => {
        if (isOpen) {
            setDisplayMode(incomingMode);
        }
    }, [isOpen, incomingMode]);

    return (
        <div className={`${styles.menuContainer} ${isOpen ? styles.open : ''}`}>
            <div className={styles.content}>
                {displayMode === 'filter' ? (
                    /* --- FILTER 버튼 클릭 시 나올 내용 --- */
                    <div className={styles.filterView}>
                        <div className={styles.section}>
                            <h3>SORT BY</h3>
                            <ul>
                                <li onClick={onClose}>NEWEST</li>
                                <li onClick={onClose}>PRICE: LOW TO HIGH</li>
                                <li onClick={onClose}>PRICE: HIGH TO LOW</li>
                            </ul>
                        </div>
                        <div className={styles.section}>
                            <h3>COLOR</h3>
                            <ul>
                                <li onClick={onClose}>BLACK</li>
                                <li onClick={onClose}>YELLOW</li>
                                <li onClick={onClose}>SILVER</li>
                            </ul>
                        </div>
                    </div>
                ) : (
                    /* --- MENU 내용 --- */
                    /* --- MENU 버튼 클릭 시 나올 내용 (기존 내용) --- */
                    <div className={styles.menuView}>
                        {/* SUN 섹션 */}
                        <div className={styles.section}>
                            <h3>SUN</h3>
                            <ul>
                                <li>ALL</li>
                                <li>NEW ARRIVALS</li>
                                <li>BEST SELLER</li>
                                <li>ACETATE SUN</li>
                                <li>METAL SUN</li>
                            </ul>
                        </div>

                        {/* OPTICAL 섹션 */}
                        <div className={styles.section}>
                            <h3>OPTICAL</h3>
                            <ul>
                                <li>ALL</li>
                                <li>NEW ARRIVALS</li>
                                <li>BEST SELLER</li>
                                <li>ACETATE SUN</li>
                                <li>METAL SUN</li>
                            </ul>
                        </div>

                        {/* 기타 메뉴 */}
                        <div className={styles.bottomLinks}>
                            <p>CART</p>
                            <p>ACCOUNT</p>
                            <ul>
                                <li>LOGIN / LOGOUT</li>
                                <li>WISHLIST</li>
                            </ul>
                            <p>ARCHIVE</p>
                            <p>ABOUT US</p>
                            <ul>
                                <li>VISIT US</li>
                                <li>SUBSCRIBE</li>
                            </ul>
                        </div>
                    </div>

                )}
            </div>
            <div className={styles.searchBar}>SEARCH...</div>
        </div>
    );
}

export default MainMenu;