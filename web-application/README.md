### Project Structure
```
/my-web-app
│
├── index.html
├── login.html
├── css
│   └── styles.css
└── js
    └── scripts.js
```

### 1. `index.html`
This is the main page of your application.

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>أكاديميايتي</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <header>
        <div class="container">
            <a href="index.html" class="logo">أكاديميا<span>يتي</span></a>
            <div class="nav">
                <button class="nav-toggler" id="navToggler">
                    <i class="fa fa-bars"></i>
                </button>
                <ul class="nav-menu collapse">
                    <li><a href="index.html">الرئيسية</a></li>
                    <li class="dropdown">
                        <a href="#">خطط الدراسة</a>
                        <ul class="dropdown-menu">
                            <li><a href="#">HTML</a></li>
                            <li><a href="#">CSS</a></li>
                            <li><a href="#">JavaScript</a></li>
                        </ul>
                    </li>
                    <li><a href="login.html">تسجيل الدخول</a></li>
                </ul>
            </div>
        </div>
    </header>

    <div class="hero">
        <div class="container">
            <h1>مرحبًا بك في أكاديميايتي</h1>
            <p>تعلم البرمجة بسهولة ويسر</p>
            <input type="text" placeholder="ابحث عن دورة...">
            <button class="btn btn-primary">بحث</button>
        </div>
    </div>

    <section class="study-plans">
        <div class="container">
            <h2>خطط الدراسة</h2>
            <div class="cards">
                <div class="card">
                    <h3>HTML</h3>
                    <p>تعلم أساسيات HTML وكيفية بناء صفحات الويب.</p>
                    <a href="#" class="btn btn-secondary">ابدأ الآن</a>
                </div>
                <div class="card">
                    <h3>CSS</h3>
                    <p>تعلم كيفية تصميم صفحات الويب باستخدام CSS.</p>
                    <a href="#" class="btn btn-secondary">ابدأ الآن</a>
                </div>
                <div class="card">
                    <h3>JavaScript</h3>
                    <p>تعلم كيفية إضافة التفاعلية إلى صفحات الويب.</p>
                    <a href="#" class="btn btn-secondary">ابدأ الآن</a>
                </div>
            </div>
        </div>
    </section>

    <section class="learning-paths">
        <div class="container">
            <h2>مسارات التعلم</h2>
            <div class="paths">
                <div class="path">
                    <h3>Front-End</h3>
                    <p>تعلم كيفية بناء واجهات المستخدم.</p>
                </div>
                <div class="path">
                    <h3>Back-End</h3>
                    <p>تعلم كيفية بناء الخوادم وقواعد البيانات.</p>
                </div>
                <div class="path">
                    <h3>Full-Stack</h3>
                    <p>اجمع بين مهارات Front-End و Back-End.</p>
                </div>
            </div>
        </div>
    </section>

    <footer>
        <div class="container">
            <p>© 2025 أكاديميايتي. جميع الحقوق محفوظة.</p>
        </div>
    </footer>

    <script src="js/scripts.js"></script>
</body>
</html>
```

### 2. `login.html`
This is the login page for your application.

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>تسجيل الدخول</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <div class="login-container">
        <h1>تسجيل الدخول</h1>
        <form>
            <input type="text" placeholder="البريد الإلكتروني" required>
            <input type="password" placeholder="كلمة المرور" required>
            <button type="submit" class="btn btn-primary">تسجيل الدخول</button>
        </form>
        <p>ليس لديك حساب؟ <a href="#">إنشاء حساب</a></p>
    </div>
</body>
</html>
```

### 3. `css/styles.css`
This file contains the styles for your application.

```css
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    direction: rtl;
}

.container {
    width: 90%;
    margin: auto;
}

header {
    background: #333;
    color: #fff;
    padding: 10px 0;
}

.logo {
    font-size: 24px;
    text-decoration: none;
    color: #fff;
}

.nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-menu {
    list-style: none;
    padding: 0;
}

.nav-menu li {
    display: inline;
    margin: 0 15px;
}

.nav-menu a {
    color: #fff;
    text-decoration: none;
}

.hero {
    background: #f4f4f4;
    padding: 50px 0;
    text-align: center;
}

.study-plans, .learning-paths {
    padding: 20px 0;
}

.cards {
    display: flex;
    justify-content: space-around;
}

.card {
    background: #fff;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 5px;
    width: 30%;
    text-align: center;
}

.path {
    background: #fff;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 5px;
    margin: 10px;
    text-align: center;
}

footer {
    background: #333;
    color: #fff;
    text-align: center;
    padding: 10px 0;
}

.login-container {
    width: 300px;
    margin: auto;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 5px;
    text-align: center;
}

.login-container input {
    width: 100%;
    padding: 10px;
    margin: 10px 0;
}

.btn {
    background: #007bff;
    color: #fff;
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

.btn-primary {
    background: #007bff;
}

.btn-secondary {
    background: #6c757d;
}
```

### 4. `js/scripts.js`
This file can contain JavaScript for interactivity. For now, it can be empty or include simple functionality like toggling the navigation menu.

```javascript
document.getElementById('navToggler').addEventListener('click', function() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('collapse');
});
```

### Summary
This project structure provides a clean and organized layout that is mobile-friendly. You can expand upon this foundation by adding more features, improving styles, and enhancing interactivity as needed.