/**
 * Experiment 2: CRUD Operations on Files using Node.js `fs` Module
 * Demonstrates Create, Read, Update (append + overwrite), Rename, and Delete
 * using `fs.promises` (async/await).
 */
const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, 'student_notes.txt');
const renamedPath = path.join(__dirname, 'student_notes_updated.txt');

async function runFileCRUD() {
  try {
    // 1. CREATE
    await fs.writeFile(
      filePath,
      'FSD Workshop-I: File System CRUD Demo\nStudent: Roshani\n',
      'utf8'
    );
    console.log('[CREATE] File created:', path.basename(filePath));

    // 2. READ
    const initialContent = await fs.readFile(filePath, 'utf8');
    console.log('\n[READ] Initial content:\n' + initialContent);

    // 3. UPDATE (Append)
    await fs.appendFile(filePath, 'Course: B.Tech III Semester (25VA351)\n', 'utf8');
    console.log('[UPDATE] Appended course information.');

    const updatedContent = await fs.readFile(filePath, 'utf8');
    console.log('\n[READ] Updated content:\n' + updatedContent);

    // 4. RENAME
    await fs.rename(filePath, renamedPath);
    console.log('[RENAME] Renamed file to:', path.basename(renamedPath));

    // Check metadata using fs.stat
    const stats = await fs.stat(renamedPath);
    console.log(`[STAT] Size: ${stats.size} bytes`);

    // 5. DELETE
    await fs.unlink(renamedPath);
    console.log('[DELETE] Deleted file:', path.basename(renamedPath));

    console.log('\nAll fs CRUD operations completed successfully!');
  } catch (err) {
    console.error('[ERROR] File operation failed:', err.message);
  }
}

runFileCRUD();
