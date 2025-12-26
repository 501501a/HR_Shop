/* Gallery.jsx */

import styles from './Gallery.module.css';

const images = [
    '/img/1.jpg',
    '/img/2.jpg',
    '/img/3.jpg',
    '/img/4.jpg',
    '/img/5.jpg',
    '/img/6.jpg',
];

function Gallery() {
    return (
        <section className={styles.gallery}>
            {images.map((src, index) => (
                <div key={index} className={styles.card}>
                    <img src={src} alt={`gallery-${index}`} />
                </div>
            ))}
        </section>
    );
}

export default Gallery;