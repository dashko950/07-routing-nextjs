import styles from './notes.module.css';

export default function NotesError() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Something went wrong</h1>
      <p className={styles.description}>An unexpected error occurred while loading notes.</p>
    </div>
  );
}
