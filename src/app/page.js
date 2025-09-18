import styles from '../styles/Home.module.css';
import Image from 'next/image';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1>Hi, favKarim</h1>
      <Image src="/profile.jpg" alt="Profile Picture" width={200} height={200} />
      <p>Welcome to my portfolio website! I&apos;m a web developer.</p>
    </div>
  );
}
