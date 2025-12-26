import { useRef } from 'react'; // useRef 추가
import Header from '../components/Header';
import styles from './ShopPage.module.css';

const products = [
    { id: 1, name: "ANGEL", color: "Yellow", images: ["/img/1.jpg", "/img/2.jpg", "/img/3.jpg", "/img/4.jpg"] },
    { id: 2, name: "ANGEL", color: "Yellow", images: ["/img/3.jpg", "/img/4.jpg", "/img/5.jpg"] },
];

function ShopPage() {
    const scrollRef = useRef([]);

    // 마우스 드래그 구현 함수
    const onDragStart = (e, index) => {
        const container = scrollRef.current[index];
        container.isDragged = true;
        container.startX = e.pageX - container.offsetLeft;
        container.scrollLeftStart = container.scrollLeft;
    };

    const onDragMove = (e, index) => {
        const container = scrollRef.current[index];
        if (!container.isDragged) return;
        e.preventDefault();
        const x = e.pageX - container.offsetLeft;
        const walk = (x - container.startX) * 1.5; // 스크롤 속도 조절
        container.scrollLeft = container.scrollLeftStart - walk;
    };

    const onDragEnd = (index) => {
        scrollRef.current[index].isDragged = false;
    };

    return (
        <div className={styles.page}>
            <Header />
            <main className={styles.container}>
                {products.map((item, idx) => (
                    <div
                        key={item.id}
                        className={styles.productRow}
                        ref={el => scrollRef.current[idx] = el}
                        onMouseDown={(e) => onDragStart(e, idx)}
                        onMouseMove={(e) => onDragMove(e, idx)}
                        onMouseUp={() => onDragEnd(idx)}
                        onMouseLeave={() => onDragEnd(idx)}
                    >
                        <div className={styles.infoCol}>
                            <h2 className={styles.name}>{item.name}</h2>
                            <p className={styles.color}>{item.color}</p>
                            <div className={styles.wishlist}>
                                <span className={styles.heartIcon}>♡</span>
                                <span>Add to Wishlist</span>
                            </div>
                        </div>

                        {item.images.map((imgSrc, index) => (
                            <div key={index} className={styles.imageCol}>
                                <img src={imgSrc} alt="" draggable="false" />
                            </div>
                        ))}
                    </div>
                ))}
            </main>
        </div>
    );
}

export default ShopPage;