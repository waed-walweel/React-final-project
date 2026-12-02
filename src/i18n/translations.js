const translations = {
  en: {
    // navbar
    home: 'Home', categories: 'Categories', products: 'Products', cart: 'Cart',
    login: 'Login', logout: 'Logout', searchPlaceholder: 'Search products...',

    // home
    heroTitle: 'Everything You Need, One Store',
    heroText: 'Beauty, clothing, home tools, sports and electronics at the best prices.',
    shopNow: 'Shop Now', shopByCategory: 'Shop by Category', featuredProducts: 'Featured Products',
    whyMono: 'Why MONO?',
    freeShipping: 'Free Shipping', freeShippingText: 'On all orders over $50',
    securePayment: 'Secure Payment', securePaymentText: 'Visa or cash on delivery',
    easyReturns: 'Easy Returns', easyReturnsText: '14 days return policy',
    support247: '24/7 Support', support247Text: 'We are always here to help',
    saleTitle: 'Up to 50% Off', saleText: 'Limited time offer on selected items', viewOffers: 'View Offers',

    // common
    loadFailed: 'Failed to load data', noProducts: 'No products found',

    // product details
    backToProducts: 'Back to products', addToCart: 'Add to Cart', adding: 'Adding...',
    addFailed: 'Failed to add to cart', reviews: 'Reviews', reviewsCount: 'reviews',
    noReviews: 'No reviews yet.', inStock: 'In stock', notFound: 'Product not found',

    // cart
    cartTitle: 'Cart', cartEmpty: 'Your cart is empty.', goShopping: 'Go shopping',
    clearCart: 'Clear cart', total: 'Total', guestNote: 'You are shopping as a guest.',
    loginToCheckout: 'Login to checkout',

    // auth
    welcome: 'Welcome To MONO', email: 'Email', password: 'Password', loading: 'Loading...',
    forgotPassword: 'Forgot your password?', clickHere: 'Click here',
    noAccount: "Don't have an account?", register: 'Register', createAccount: 'Create an account',
    fullName: 'Full Name', userName: 'User Name', phone: 'Phone Number',
    haveAccount: 'Already have an account?', loginHere: 'Login here',
    registerFailed: 'Registration failed. Please try again.', loginFailed: 'Login failed. Please try again.',
    registeredNote: 'Account created. Please confirm your email, then login.',

    // forgot password
    forgotTitle: 'Forgot password', stepEmail: 'Email', stepCode: 'Code', stepPassword: 'New password',
    enterEmailText: 'Enter your email and we will send you a code.', sendCode: 'Send code', sending: 'Sending...',
    codeSentTo: 'We sent a code to', code: 'Code', continue: 'Continue', changeEmail: 'Change email',
    chooseNewPassword: 'Choose a new password.', newPassword: 'New password',
    confirmPassword: 'Confirm password', resetPassword: 'Reset password', saving: 'Saving...',
    reenterCode: 'Re-enter code', backToLogin: 'Back to login',
    sendCodeFailed: 'Could not send the code. Try again.', resetFailed: 'Reset failed. Check the code and try again.',

    // validation
    emailRequired: 'Email is required', emailInvalid: 'Invalid email format',
    passwordRequired: 'Password is required', passwordMin: 'At least 6 characters',
    passwordUpper: 'Needs an uppercase letter', passwordLower: 'Needs a lowercase letter',
    passwordNumber: 'Needs a number', passwordSpecial: 'Needs a special character',
    fullNameRequired: 'Full name is required', userNameRequired: 'User name is required',
    min3: 'At least 3 characters', phoneRequired: 'Phone number is required',
    phoneInvalid: 'Must start with 05 and be 10 digits', codeRequired: 'Code is required',
    codeDigits: 'Digits only', confirmRequired: 'Please confirm your password',
    passwordsMismatch: 'Passwords do not match',

    // footer
    footerDesc: 'Architectural, high-contrast lifestyle editorial and modular technical provisions for design-literate living.',
    enterEmail: 'Enter your email', subscribe: 'Subscribe',
    footerShop: 'SHOP', allProducts: 'All Products', newReleases: 'New Releases', editorialArchive: 'Editorial Archive',
    footerSupport: 'SUPPORT', orderTracking: 'Order Tracking', returnsCare: 'Returns & Care',
    shippingInquiries: 'Shipping Inquiries', contactBureau: 'Contact Bureau',
    footerCompany: 'COMPANY', designEthos: 'Design Ethos', ateliers: 'Ateliers',
    sustainability: 'Sustainability', careers: 'Careers',
    footerLegal: 'LEGAL', privacyPolicy: 'Privacy Policy', terms: 'Terms of Service',
    cookieSettings: 'Cookie Settings', accessibility: 'Accessibility',
    copyright: '© 2025 MONO Objects & Apparel. All rights reserved.',
  },

  ar: {
    home: 'الرئيسية', categories: 'التصنيفات', products: 'المنتجات', cart: 'السلة',
    login: 'تسجيل الدخول', logout: 'تسجيل الخروج', searchPlaceholder: 'ابحث عن منتج...',

    heroTitle: 'كل ما تحتاجه في متجر واحد',
    heroText: 'مستحضرات تجميل، ملابس، أدوات منزلية، رياضة وإلكترونيات بأفضل الأسعار.',
    shopNow: 'تسوّق الآن', shopByCategory: 'تسوّق حسب التصنيف', featuredProducts: 'منتجات مميزة',
    whyMono: 'لماذا MONO؟',
    freeShipping: 'شحن مجاني', freeShippingText: 'على الطلبات فوق 50$',
    securePayment: 'دفع آمن', securePaymentText: 'فيزا أو الدفع عند الاستلام',
    easyReturns: 'إرجاع سهل', easyReturnsText: 'سياسة إرجاع لمدة 14 يوماً',
    support247: 'دعم على مدار الساعة', support247Text: 'نحن هنا دائماً لمساعدتك',
    saleTitle: 'خصم حتى 50%', saleText: 'عرض لفترة محدودة على منتجات مختارة', viewOffers: 'شاهد العروض',

    loadFailed: 'فشل تحميل البيانات', noProducts: 'لا توجد منتجات',

    backToProducts: 'العودة إلى المنتجات', addToCart: 'أضف إلى السلة', adding: 'جاري الإضافة...',
    addFailed: 'فشلت الإضافة إلى السلة', reviews: 'التقييمات', reviewsCount: 'تقييم',
    noReviews: 'لا توجد تقييمات بعد.', inStock: 'المتوفر', notFound: 'المنتج غير موجود',

    cartTitle: 'السلة', cartEmpty: 'سلتك فارغة.', goShopping: 'ابدأ التسوق',
    clearCart: 'تفريغ السلة', total: 'المجموع', guestNote: 'أنت تتسوق كزائر.',
    loginToCheckout: 'سجّل الدخول لإتمام الطلب',

    welcome: 'أهلاً بك في MONO', email: 'البريد الإلكتروني', password: 'كلمة المرور', loading: 'جاري التحميل...',
    forgotPassword: 'نسيت كلمة المرور؟', clickHere: 'اضغط هنا',
    noAccount: 'ليس لديك حساب؟', register: 'إنشاء حساب', createAccount: 'إنشاء حساب جديد',
    fullName: 'الاسم الكامل', userName: 'اسم المستخدم', phone: 'رقم الهاتف',
    haveAccount: 'لديك حساب بالفعل؟', loginHere: 'سجّل الدخول من هنا',
    registerFailed: 'فشل إنشاء الحساب. حاول مرة أخرى.', loginFailed: 'فشل تسجيل الدخول. حاول مرة أخرى.',
    registeredNote: 'تم إنشاء الحساب. يرجى تأكيد بريدك الإلكتروني ثم تسجيل الدخول.',

    forgotTitle: 'نسيت كلمة المرور', stepEmail: 'البريد', stepCode: 'الرمز', stepPassword: 'كلمة مرور جديدة',
    enterEmailText: 'أدخل بريدك الإلكتروني وسنرسل لك رمزاً.', sendCode: 'إرسال الرمز', sending: 'جاري الإرسال...',
    codeSentTo: 'أرسلنا رمزاً إلى', code: 'الرمز', continue: 'متابعة', changeEmail: 'تغيير البريد',
    chooseNewPassword: 'اختر كلمة مرور جديدة.', newPassword: 'كلمة المرور الجديدة',
    confirmPassword: 'تأكيد كلمة المرور', resetPassword: 'إعادة تعيين كلمة المرور', saving: 'جاري الحفظ...',
    reenterCode: 'إعادة إدخال الرمز', backToLogin: 'العودة لتسجيل الدخول',
    sendCodeFailed: 'تعذّر إرسال الرمز. حاول مرة أخرى.', resetFailed: 'فشلت إعادة التعيين. تحقق من الرمز وحاول مرة أخرى.',

    emailRequired: 'البريد الإلكتروني مطلوب', emailInvalid: 'صيغة البريد الإلكتروني غير صحيحة',
    passwordRequired: 'كلمة المرور مطلوبة', passwordMin: '6 أحرف على الأقل',
    passwordUpper: 'يجب أن تحتوي على حرف كبير', passwordLower: 'يجب أن تحتوي على حرف صغير',
    passwordNumber: 'يجب أن تحتوي على رقم', passwordSpecial: 'يجب أن تحتوي على رمز خاص',
    fullNameRequired: 'الاسم الكامل مطلوب', userNameRequired: 'اسم المستخدم مطلوب',
    min3: '3 أحرف على الأقل', phoneRequired: 'رقم الهاتف مطلوب',
    phoneInvalid: 'يجب أن يبدأ بـ 05 ويتكون من 10 أرقام', codeRequired: 'الرمز مطلوب',
    codeDigits: 'أرقام فقط', confirmRequired: 'يرجى تأكيد كلمة المرور',
    passwordsMismatch: 'كلمتا المرور غير متطابقتين',

    footerDesc: 'محتوى معماري عالي التباين لأسلوب الحياة، ومستلزمات تقنية متكاملة لمن يقدّر التصميم.',
    enterEmail: 'أدخل بريدك الإلكتروني', subscribe: 'اشتراك',
    footerShop: 'التسوق', allProducts: 'كل المنتجات', newReleases: 'وصل حديثاً', editorialArchive: 'الأرشيف التحريري',
    footerSupport: 'الدعم', orderTracking: 'تتبع الطلب', returnsCare: 'الإرجاع والعناية',
    shippingInquiries: 'استفسارات الشحن', contactBureau: 'تواصل معنا',
    footerCompany: 'الشركة', designEthos: 'فلسفة التصميم', ateliers: 'الورش',
    sustainability: 'الاستدامة', careers: 'الوظائف',
    footerLegal: 'قانوني', privacyPolicy: 'سياسة الخصوصية', terms: 'شروط الخدمة',
    cookieSettings: 'إعدادات الكوكيز', accessibility: 'إمكانية الوصول',
    copyright: '© 2025 MONO للأغراض والأزياء. جميع الحقوق محفوظة.',
  },
}

export default translations