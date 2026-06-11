const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const app = express();

app.use(bodyParser.json());
app.use(express.static('.')); // لخدمة ملف index.html

// نقطة استقبال البيانات
app.post('/send-data', (req, res) => {
    const { username, password } = req.body;
    
    // حفظ البيانات في ملف JSON
    fs.appendFile('users.json', `\n{"username": "${username}", "password": "${password}"}`, (err) => {
        if (err) {
            console.error(err);
            res.status(500).json({ success: false });
        } else {
            console.log(`تم حفظ بيانات: ${username}`);
            res.json({ success: true });
        }
    });
});

app.listen(3000, () => {
    console.log('الخادم يعمل على المنفذ 3000');
});
