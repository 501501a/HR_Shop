import styles from './Footer.module.css';

function Footer() {
    const text = "Reject the ordinary, embrace the extraordinary.";

    return (
        <footer className={styles.footer}>
            <div className={styles.marquee}>
                <span>{text.repeat(10)}</span>
                <span>{text.repeat(10)}</span>
            </div>
        </footer>
    );
}

export default Footer;