const db = require('./db');
const bcrypt = require('bcryptjs');

// Migration script untuk menambahkan role-based access control
async function migrateRBAC() {
    console.log('🚀 Starting RBAC migration...');

    try {
        // 1. Add role column to users table
        console.log('📝 Adding role column to users table...');
        await query(`
      ALTER TABLE users 
      ADD COLUMN role ENUM('admin', 'petugas', 'pengunjung') 
      DEFAULT 'pengunjung' 
      AFTER password
    `);

        // 2. Update sewa table for approval workflow
        console.log('📝 Updating sewa table for approval workflow...');

        await query(`ALTER TABLE sewa ADD COLUMN user_id INT NULL AFTER id`);
        await query(`ALTER TABLE sewa ADD COLUMN status_pengajuan ENUM('pending', 'approved', 'rejected') DEFAULT 'pending' AFTER status`);
        await query(`ALTER TABLE sewa ADD COLUMN approved_by INT NULL AFTER status_pengajuan`);
        await query(`ALTER TABLE sewa ADD COLUMN approved_at DATETIME NULL AFTER approved_by`);
        await query(`ALTER TABLE sewa ADD COLUMN keterangan TEXT NULL AFTER approved_at`);

        // 3. Create demo accounts
        console.log('👤 Creating demo accounts...');

        const adminPassword = bcrypt.hashSync('admin123', 10);
        const petugasPassword = bcrypt.hashSync('petugas123', 10);
        const pengunjungPassword = bcrypt.hashSync('pengunjung123', 10);

        const existingAdmin = await query("SELECT id FROM users WHERE email = 'admin@demo.com'");

        if (existingAdmin.length === 0) {
            await query(`INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)`,
                ['Admin System', 'admin@demo.com', adminPassword, 'admin']);
            await query(`INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)`,
                ['Petugas Satu', 'petugas@demo.com', petugasPassword, 'petugas']);
            await query(`INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)`,
                ['Pengunjung Demo', 'pengunjung@demo.com', pengunjungPassword, 'pengunjung']);

            console.log('✅ Demo accounts created!');
            console.log('');
            console.log('📧 Demo Credentials:');
            console.log('   Admin:      admin@demo.com / admin123');
            console.log('   Petugas:    petugas@demo.com / petugas123');
            console.log('   Pengunjung: pengunjung@demo.com / pengunjung123');
        } else {
            console.log('ℹ️  Demo accounts already exist');
        }

        console.log('');
        console.log('✅ Migration completed successfully!');
        db.end();

    } catch (error) {
        console.error('❌ Migration failed:', error.message);
        db.end();
    }
}

function query(sql, params = []) {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_FIELDNAME') {
                    console.log('ℹ️  Column already exists, skipping...');
                    resolve([]);
                } else {
                    reject(err);
                }
            } else {
                resolve(result);
            }
        });
    });
}

migrateRBAC();
