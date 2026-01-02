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
                    <div className={styles.filterView}>
                        <div className={styles.filterSection}>
                            <h3 className={styles.filterTitle}>MAIN CHOICE</h3>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                        </div>
                        <div className={styles.filterSection}>
                            <h3 className={styles.filterTitle}>MAIN CHOICE</h3>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                        </div>
                        <div className={styles.filterSection}>
                            <h3 className={styles.filterTitle}>MAIN CHOICE</h3>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                        </div>
                        <div className={styles.filterSection}>
                            <h3 className={styles.filterTitle}>MAIN CHOICE</h3>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
                            <div className={styles.checkGroup}>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    SUN
                                </label>
                                <label className={styles.checkItem}>
                                    <input type="checkbox" />
                                    <span className={styles.checkbox}></span>
                                    OPTICAL
                                </label>
                            </div>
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
                        <div className={styles.section}>
                            <h3>CART</h3>
                            <h3>ACCOUNT</h3>
                            <ul>
                                <li>LOGIN / LOGOUT</li>
                                <li>WISHLIST</li>
                            </ul>
                            <h3>ARCHIVE</h3>
                            <h3>ABOUT US</h3>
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