// ============================================================
//  i18n Translations
// ============================================================
const translations = {
    ar: {
        // Navbar
        nav_home:       'الرئيسية',
        nav_products:   'منتجاتنا',
        nav_features:   'مميزاتنا',
        nav_process:    'عملية الإنتاج',
        nav_stats:      'أرقامنا',
        nav_about:      'عن الشركة',
        nav_contact:    'تواصل معنا',
        logo_text:      'وَرق الصناعة',

        // Hero
        hero_badge:         '🌿 مصنع معتمد بيئياً منذ 2001',
        hero_title:         'رواد صناعة <span class="accent-text">الورق</span> في المنطقة',
        hero_title_accent:  'الورق',
        hero_desc:          'نقدم حلول ورقية صناعية متكاملة من ورق الكرافت والكرتون والورق المعاد تدويره، بجودة تلبي أعلى المعايير الدولية.',
        hero_btn1:          'استعرض منتجاتنا',
        hero_btn2:          'اطلب عرض سعر',
        hero_stat1_num:     '+٢٠',
        hero_stat1_label:   'سنة خبرة',
        hero_stat2_num:     '+٥٠٠',
        hero_stat2_label:   'عميل موثوق',
        hero_stat3_num:     '٣٠+',
        hero_stat3_label:   'دولة نصدر إليها',

        // Products section
        prod_tag:       'منتجاتنا',
        prod_title:     'تشكيلة شاملة من الحلول الورقية',
        prod_subtitle:  'نوفر طيفاً واسعاً من منتجات الورق الصناعي لتلبية احتياجات كل قطاع',

        // Filters
        filter_all:       'الكل',
        filter_kraft:     'كرافت',
        filter_packaging: 'تغليف',
        filter_recycled:  'معاد تدويره',
        filter_specialty: 'خاص',

        // Badges
        badge_bestseller: 'الأكثر طلباً',
        badge_stock:      'مخزون دائم',
        badge_eco:        'صديق للبيئة',
        badge_new:        'جديد',

        // Products
        btn_quote:   'طلب سعر',
        p1_name:     'لفات ورق الكرافت',
        p1_desc:     'ورق كرافت عالي المقاومة مثالي للتعبئة الصناعية الثقيلة. متوفر بأوزان وعروض متعددة.',
        p1_spec1:    '70-150 جم/م²',
        p1_spec2:    '60-200 سم',
        p2_name:     'صفائح الكرتون المضلع',
        p2_desc:     'كرتون مضلع وعادي بمتانة عالية للتغليف الوقائي وتصنيع الصناديق والعبوات.',
        p2_spec1:    'طبقة واحدة وثلاثية',
        p2_spec2:    'ISO 9001',
        p3_name:     'ورق التغليف والحشو',
        p3_desc:     'حلول تغليف مرنة للحفاظ على المنتجات أثناء الشحن، متوفرة بألوان وطبعات مخصصة.',
        p3_spec1:    'طباعة مخصصة',
        p3_spec2:    'مقاوم للرطوبة',
        p4_name:     'الورق المعاد تدويره',
        p4_desc:     'ورق مئة بالمئة من مواد مستهلكة معاد تدويرها، مثالي للطباعة والاستخدامات المكتبية.',
        p4_spec1:    '100% معاد تدويره',
        p4_spec2:    'FSC معتمد',
        p5_name:     'ورق مقاوم للماء',
        p5_desc:     'ورق صناعي خاص بطبقة حماية ضد الرطوبة والمياه، للاستخدامات الخارجية والغذائية.',
        p5_spec1:    'مقاومة عالية',
        p5_spec2:    'آمن غذائياً',
        p6_name:     'ورق الطباعة الفاخر',
        p6_desc:     'ورق طباعة عالي الوضوح بأوزان مختلفة، مناسب لكتالوجات الأعمال والمطبوعات الفاخرة.',
        p6_spec1:    'ألوان حية',
        p6_spec2:    '90-350 جم',

        // Features
        feat_tag:       'لماذا نحن',
        feat_title:     'ما يميزنا عن غيرنا',
        feat1_title:    'جودة عالمية',
        feat1_desc:     'رقابة صارمة على الجودة وفق معايير ISO، مع اختبارات معملية لكل دفعة إنتاج.',
        feat2_title:    'مسؤولية بيئية',
        feat2_desc:     'ملتزمون بالاستدامة من خلال إعادة التدوير والتشجير وتقليل البصمة الكربونية.',
        feat3_title:    'توصيل سريع',
        feat3_desc:     'شبكة لوجستية متكاملة تضمن وصول طلباتك في الوقت المحدد داخل وخارج البلاد.',
        feat4_title:    'مقاسات مخصصة',
        feat4_desc:     'تصنيع وفق احتياجاتك تماماً، بأي وزن أو مقاس أو مواصفة تريدها.',
        feat5_title:    'عقود طويلة الأمد',
        feat5_desc:     'نبني شراكات استراتيجية حقيقية مع عملائنا بأسعار تنافسية وخدمات مميزة.',
        feat6_title:    'دعم فني ٢٤/٧',
        feat6_desc:     'فريق متخصص متاح على مدار الساعة لدعمك ومساعدتك في اختيار المنتج المناسب.',

        // Process
        proc_tag:       'كيف نعمل',
        proc_title:     'عملية الإنتاج لدينا',
        proc_subtitle:  'من المادة الخام إلى يدك، كل خطوة بدقة واحترافية',
        step1_num:      '١',
        step1_title:    'مواد خام مستدامة',
        step1_desc:     'نحصل على الخشب والمواد الأولية من مصادر معتمدة ومراعية للبيئة',
        step2_num:      '٢',
        step2_title:    'التصنيع والمعالجة',
        step2_desc:     'معدات أوروبية متطورة لتحويل المواد الخام إلى ورق بمواصفات عالية',
        step3_num:      '٣',
        step3_title:    'مراقبة الجودة',
        step3_desc:     'اختبارات معملية دقيقة للوزن والمتانة والمطابقة للمواصفات القياسية',
        step4_num:      '٤',
        step4_title:    'التعبئة والشحن',
        step4_desc:     'تعبئة آمنة وشحن موثوق إلى أي وجهة داخل المنطقة وخارجها',

        // Stats
        stat1_unit:     'طن/سنة',
        stat1_label:    'طاقة إنتاجية',
        stat2_label:    'عميل حول العالم',
        stat3_unit:     'دولة',
        stat3_label:    'نصدر إليها',
        stat4_unit:     'سنة',
        stat4_label:    'من الخبرة الصناعية',

        // Certifications
        cert_tag:   'اعتماداتنا',
        cert_title: 'شهادات الجودة والاعتماد',
        cert1:      'إدارة الجودة',
        cert2:      'إدارة الغابات',
        cert3:      'الإدارة البيئية',
        cert4:      'إعادة التدوير',
        cert5:      'الأمان الغذائي',

        // About
        about_tag:   'من نحن',
        about_title: 'قصة وَرق الصناعة',
        about_p1:    'منذ عام ٢٠٠١، نبني في وَرق الصناعة إرثاً راسخاً في صناعة الورق الصناعي. بدأنا بمصنع متواضع وتوسعنا لنصبح من أكبر موردي الورق الصناعي في المنطقة العربية.',
        about_p2:    'نؤمن بأن الجودة والاستدامة ليستا خيارين متعارضين، بل شريكان في كل لفة ورق نصنعها. هدفنا دائماً أن يكون كل عميل شريكاً حقيقياً في رحلة النمو.',
        val1:        'نزاهة تامة في التعامل',
        val2:        'التزام بالمواعيد والتسليم',
        val3:        'ابتكار مستمر في المنتجات',
        val4:        'مسؤولية بيئية واجتماعية',
        about_cta:   'تواصل معنا الآن',

        // Contact
        contact_tag:      'تواصل معنا',
        contact_title:    'نحن هنا لخدمتك',
        contact_subtitle: 'اتصل بنا لمناقشة احتياجاتك والحصول على أفضل الأسعار',
        info_addr_title:  'عنواننا',
        info_addr:        'المنطقة الصناعية، المجمع الصناعي رقم ١٢، المدينة الصناعية',
        info_phone_title: 'هاتف',
        info_email_title: 'البريد الإلكتروني',
        info_hours_title: 'ساعات العمل',
        info_hours1:      'السبت – الخميس: ٨ صباحاً – ٦ مساءً',
        info_hours2:      'الجمعة: مغلق',

        // Form
        form_title:          'أرسل لنا رسالة',
        form_name:           'اسمك الكامل',
        form_phone:          'رقم الهاتف',
        form_email:          'بريدك الإلكتروني',
        form_select_default: 'اختر المنتج المطلوب',
        form_select_custom:  'منتج خاص',
        form_msg:            'تفاصيل طلبك أو استفسارك...',
        form_submit:         'إرسال الرسالة',
        form_sending:        'جارٍ الإرسال...',
        form_success:        'تم الإرسال بنجاح!',

        // Modal
        modal_title:   'طلب عرض سعر',
        modal_company: 'اسم الشركة',
        modal_email:   'البريد الإلكتروني',
        modal_phone:   'رقم الهاتف',
        modal_qty:     'الكمية المطلوبة (طن)',
        modal_specs:   'المقاس أو المواصفات المطلوبة',
        modal_submit:  'إرسال الطلب',

        // Footer
        footer_desc:     'رواد في تصنيع وتوريد الورق الصناعي بجودة عالمية ومسؤولية بيئية منذ ٢٠٠١.',
        footer_quick:    'روابط سريعة',
        footer_products: 'منتجاتنا',
        footer_contact:  'معلومات التواصل',
        footer_addr:     'المنطقة الصناعية، المجمع ١٢',
        footer_copy:     'جميع الحقوق محفوظة © ٢٠٢٦ وَرق الصناعة',
        footer_made:     'صُنع بـ ❤ لخدمة صناعة الورق العربية',
        fp1:             'لفات الكرافت',
        fp2:             'الكرتون المضلع',
        fp3:             'ورق التغليف',
        fp4:             'الورق المعاد تدويره',
        fp5:             'منتجات خاصة',

        // Admin
        nav_admin:          'الإدارة',
        admin_tag:          'الإدارة الداخلية',
        admin_title:        'لوحة إدارة الشركة',
        admin_subtitle:     'إدارة المنتجات وتسجيل حضور الموظفين',
        admin_stat1:        'إجمالي المنتجات',
        admin_stat2:        'الموظفون',
        admin_stat3:        'حاضرون اليوم',
        admin_stat4:        'تاريخ اليوم',
        admin_tab1:         'المنتجات',
        admin_tab2:         'الموظفون',
        admin_tab3:         'الحضور',
        admin_add_product:  'إضافة منتج جديد',
        admin_pname:        'اسم المنتج',
        admin_pname_ph:     'مثال: لفات ورق الكرافت',
        admin_pcat:         'التصنيف',
        admin_pspec:        'المواصفة / الوزن',
        admin_pspec_ph:     'مثال: 70-150 جم/م²',
        admin_pprice:       'السعر (جنيه/طن)',
        admin_pdesc:        'الوصف',
        admin_pdesc_ph:     'وصف مختصر للمنتج...',
        admin_save:         'حفظ المنتج',
        admin_prod_list:    'قائمة المنتجات',
        admin_search_prod:  'ابحث عن منتج...',
        admin_add_emp:      'إضافة موظف',
        admin_ename:        'الاسم الكامل',
        admin_ename_ph:     'اسم الموظف',
        admin_erole:        'الوظيفة',
        admin_erole_ph:     'مثال: مشرف إنتاج',
        admin_edept:        'القسم',
        admin_ephone:       'رقم الهاتف',
        admin_save_emp:     'حفظ الموظف',
        admin_emp_list:     'سجل الموظفين',
        admin_search_emp:   'ابحث عن موظف...',
        admin_reg_att:      'تسجيل الحضور',
        admin_att_emp:      'الموظف',
        admin_select_emp:   'اختر موظف...',
        admin_att_date:     'التاريخ',
        admin_att_status:   'الحالة',
        admin_att_time:     'وقت الوصول',
        admin_att_notes:    'ملاحظات',
        admin_att_notes_ph: 'اختياري...',
        admin_save_att:     'تسجيل الحضور',
        admin_att_list:     'سجل الحضور',
        admin_filter_emp:   'فلتر بالموظف',
        admin_filter_status:'فلتر بالحالة',
        att_present:        'حاضر',
        att_absent:         'غائب',
        att_late:           'متأخر',
        dept1: 'الإنتاج', dept2: 'المبيعات', dept3: 'الجودة', dept4: 'اللوجستيات', dept5: 'الإدارة',
    },

    en: {
        // Navbar
        nav_home:       'Home',
        nav_products:   'Products',
        nav_features:   'Why Us',
        nav_process:    'Process',
        nav_stats:      'Numbers',
        nav_about:      'About',
        nav_contact:    'Contact',
        logo_text:      'Industrial Paper',

        // Hero
        hero_badge:         '🌿 Eco-Certified Manufacturer Since 2001',
        hero_title:         'The Region\'s Leading <span class="accent-text">Paper</span> Manufacturer',
        hero_title_accent:  'Paper',
        hero_desc:          'We provide integrated industrial paper solutions — kraft paper, cardboard, and recycled paper — meeting the highest international quality standards.',
        hero_btn1:          'Explore Products',
        hero_btn2:          'Request a Quote',
        hero_stat1_num:     '+20',
        hero_stat1_label:   'Years of Experience',
        hero_stat2_num:     '+500',
        hero_stat2_label:   'Trusted Clients',
        hero_stat3_num:     '30+',
        hero_stat3_label:   'Export Countries',

        // Products section
        prod_tag:       'Our Products',
        prod_title:     'A Complete Range of Paper Solutions',
        prod_subtitle:  'We offer a wide spectrum of industrial paper products to meet every sector\'s needs',

        // Filters
        filter_all:       'All',
        filter_kraft:     'Kraft',
        filter_packaging: 'Packaging',
        filter_recycled:  'Recycled',
        filter_specialty: 'Specialty',

        // Badges
        badge_bestseller: 'Best Seller',
        badge_stock:      'Always In Stock',
        badge_eco:        'Eco-Friendly',
        badge_new:        'New',

        // Products
        btn_quote:   'Request Quote',
        p1_name:     'Kraft Paper Rolls',
        p1_desc:     'High-strength kraft paper ideal for heavy-duty industrial packaging. Available in multiple weights and widths.',
        p1_spec1:    '70–150 gsm',
        p1_spec2:    '60–200 cm',
        p2_name:     'Corrugated Cardboard Sheets',
        p2_desc:     'Corrugated and flat cardboard with superior durability for protective packaging and box manufacturing.',
        p2_spec1:    'Single & Triple Wall',
        p2_spec2:    'ISO 9001',
        p3_name:     'Wrapping & Tissue Paper',
        p3_desc:     'Flexible packaging solutions to protect products during shipping, available with custom colors and prints.',
        p3_spec1:    'Custom Printing',
        p3_spec2:    'Moisture Resistant',
        p4_name:     'Recycled Paper',
        p4_desc:     '100% post-consumer recycled material, perfect for printing and office use.',
        p4_spec1:    '100% Recycled',
        p4_spec2:    'FSC Certified',
        p5_name:     'Water-Resistant Paper',
        p5_desc:     'Specialty industrial paper with a moisture and water-protection coating for outdoor and food-grade use.',
        p5_spec1:    'High Resistance',
        p5_spec2:    'Food-Safe',
        p6_name:     'Premium Printing Paper',
        p6_desc:     'High-clarity printing paper in various weights, suitable for business catalogues and premium print materials.',
        p6_spec1:    'Vivid Colors',
        p6_spec2:    '90–350 gsm',

        // Features
        feat_tag:       'Why Us',
        feat_title:     'What Sets Us Apart',
        feat1_title:    'World-Class Quality',
        feat1_desc:     'Strict ISO-compliant quality control with laboratory testing on every production batch.',
        feat2_title:    'Environmental Responsibility',
        feat2_desc:     'Committed to sustainability through recycling, reforestation, and carbon footprint reduction.',
        feat3_title:    'Fast Delivery',
        feat3_desc:     'A comprehensive logistics network ensuring your orders arrive on time, locally and internationally.',
        feat4_title:    'Custom Dimensions',
        feat4_desc:     'Manufactured exactly to your specifications — any weight, size, or grade you need.',
        feat5_title:    'Long-Term Contracts',
        feat5_desc:     'We build real strategic partnerships with our clients at competitive prices and premium service.',
        feat6_title:    '24/7 Technical Support',
        feat6_desc:     'A specialized team available around the clock to support you and help select the right product.',

        // Process
        proc_tag:       'How We Work',
        proc_title:     'Our Production Process',
        proc_subtitle:  'From raw material to your hands — every step with precision and professionalism',
        step1_num:      '1',
        step1_title:    'Sustainable Raw Materials',
        step1_desc:     'We source wood and raw materials from certified, environmentally responsible suppliers',
        step2_num:      '2',
        step2_title:    'Manufacturing & Processing',
        step2_desc:     'Advanced European equipment converts raw materials into paper with premium specifications',
        step3_num:      '3',
        step3_title:    'Quality Control',
        step3_desc:     'Precise laboratory tests for weight, durability, and compliance with industry standards',
        step4_num:      '4',
        step4_title:    'Packaging & Shipping',
        step4_desc:     'Secure packaging and reliable shipping to any destination, regionally and globally',

        // Stats
        stat1_unit:     'tons/year',
        stat1_label:    'Production Capacity',
        stat2_label:    'Clients Worldwide',
        stat3_unit:     'Countries',
        stat3_label:    'We Export To',
        stat4_unit:     'Years',
        stat4_label:    'Industrial Experience',

        // Certifications
        cert_tag:   'Our Certifications',
        cert_title: 'Quality & Compliance Certifications',
        cert1:      'Quality Management',
        cert2:      'Forest Management',
        cert3:      'Environmental Management',
        cert4:      'Recycling Certification',
        cert5:      'Food Safety',

        // About
        about_tag:   'Who We Are',
        about_title: 'The Industrial Paper Story',
        about_p1:    'Since 2001, Industrial Paper has been building a solid legacy in industrial paper manufacturing. We started as a modest factory and grew into one of the region\'s largest industrial paper suppliers.',
        about_p2:    'We believe quality and sustainability are not competing choices — they are partners in every roll of paper we produce. Our constant goal is to make every client a genuine partner in our growth journey.',
        val1:        'Full integrity in every deal',
        val2:        'On-time delivery, every time',
        val3:        'Continuous product innovation',
        val4:        'Environmental & social responsibility',
        about_cta:   'Contact Us Now',

        // Contact
        contact_tag:      'Contact Us',
        contact_title:    'We Are Here to Serve You',
        contact_subtitle: 'Reach out to discuss your needs and get the best pricing',
        info_addr_title:  'Our Address',
        info_addr:        'Industrial Zone, Industrial Complex No. 12, Industrial City',
        info_phone_title: 'Phone',
        info_email_title: 'Email',
        info_hours_title: 'Working Hours',
        info_hours1:      'Sat – Thu: 8:00 AM – 6:00 PM',
        info_hours2:      'Friday: Closed',

        // Form
        form_title:          'Send Us a Message',
        form_name:           'Your Full Name',
        form_phone:          'Phone Number',
        form_email:          'Email Address',
        form_select_default: 'Select a product',
        form_select_custom:  'Custom Product',
        form_msg:            'Details of your order or inquiry...',
        form_submit:         'Send Message',
        form_sending:        'Sending...',
        form_success:        'Sent Successfully!',

        // Modal
        modal_title:   'Request a Quote',
        modal_company: 'Company Name',
        modal_email:   'Email Address',
        modal_phone:   'Phone Number',
        modal_qty:     'Required Quantity (tons)',
        modal_specs:   'Size or Required Specifications',
        modal_submit:  'Submit Request',

        // Footer
        footer_desc:     'Leaders in manufacturing and supplying industrial paper with world-class quality and environmental responsibility since 2001.',
        footer_quick:    'Quick Links',
        footer_products: 'Our Products',
        footer_contact:  'Contact Info',
        footer_addr:     'Industrial Zone, Complex 12',
        footer_copy:     'All Rights Reserved © 2026 Industrial Paper',
        footer_made:     'Made with ❤ for the Arab paper industry',
        fp1:             'Kraft Rolls',
        fp2:             'Corrugated Cardboard',
        fp3:             'Wrapping Paper',
        fp4:             'Recycled Paper',
        fp5:             'Special Products',

        // Admin
        nav_admin:          'Admin',
        admin_tag:          'Internal Management',
        admin_title:        'Company Admin Panel',
        admin_subtitle:     'Manage products and employee attendance',
        admin_stat1:        'Total Products',
        admin_stat2:        'Employees',
        admin_stat3:        'Present Today',
        admin_stat4:        'Today\'s Date',
        admin_tab1:         'Products',
        admin_tab2:         'Employees',
        admin_tab3:         'Attendance',
        admin_add_product:  'Add New Product',
        admin_pname:        'Product Name',
        admin_pname_ph:     'e.g. Kraft Paper Rolls',
        admin_pcat:         'Category',
        admin_pspec:        'Spec / Weight',
        admin_pspec_ph:     'e.g. 70-150 gsm',
        admin_pprice:       'Price (EGP/ton)',
        admin_pdesc:        'Description',
        admin_pdesc_ph:     'Brief product description...',
        admin_save:         'Save Product',
        admin_prod_list:    'Product List',
        admin_search_prod:  'Search products...',
        admin_add_emp:      'Add Employee',
        admin_ename:        'Full Name',
        admin_ename_ph:     'Employee name',
        admin_erole:        'Job Title',
        admin_erole_ph:     'e.g. Production Supervisor',
        admin_edept:        'Department',
        admin_ephone:       'Phone Number',
        admin_save_emp:     'Save Employee',
        admin_emp_list:     'Employee Records',
        admin_search_emp:   'Search employees...',
        admin_reg_att:      'Register Attendance',
        admin_att_emp:      'Employee',
        admin_select_emp:   'Select employee...',
        admin_att_date:     'Date',
        admin_att_status:   'Status',
        admin_att_time:     'Arrival Time',
        admin_att_notes:    'Notes',
        admin_att_notes_ph: 'Optional...',
        admin_save_att:     'Save Attendance',
        admin_att_list:     'Attendance Records',
        admin_filter_emp:   'Filter by Employee',
        admin_filter_status:'Filter by Status',
        att_present:        'Present',
        att_absent:         'Absent',
        att_late:           'Late',
        dept1: 'Production', dept2: 'Sales', dept3: 'Quality', dept4: 'Logistics', dept5: 'Admin',
    }
};

// ============================================================
//  i18n Engine
// ============================================================
let currentLang = localStorage.getItem('lang') || 'ar';

function applyLanguage(lang) {
    const t = translations[lang];
    const html = document.documentElement;

    // Set html dir & lang
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update label on toggle button
    document.getElementById('langLabel').textContent = lang === 'ar' ? 'EN' : 'عربي';

    // Translate all [data-i18n] elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) {
            // Allow HTML content for elements that need it (hero title)
            if (key === 'hero_title') {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) el.setAttribute('placeholder', t[key]);
    });

    // Update page title
    document.title = lang === 'ar'
        ? 'وَرق الصناعة | Industrial Paper'
        : 'Industrial Paper | وَرق الصناعة';

    // Update meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
        metaDesc.content = lang === 'ar'
            ? 'وَرق الصناعة - رائدون في تصنيع وتوريد ورق الكرافت والكرتون والورق المعاد تدويره بجودة عالمية.'
            : 'Industrial Paper - Leaders in manufacturing and supplying kraft paper, cardboard, and recycled paper with world-class quality.';
    }

    // Update font family via CSS variable
    document.body.style.fontFamily = lang === 'ar'
        ? "'Cairo', 'Tajawal', sans-serif"
        : "'Inter', sans-serif";

    // Flip process arrows for LTR
    document.querySelectorAll('.process-arrow').forEach(arrow => {
        arrow.innerHTML = lang === 'ar' ? '&#8592;' : '&#8594;';
    });

    // Flip footer arrow icons
    document.querySelectorAll('.footer-arrow').forEach(icon => {
        icon.className = lang === 'ar'
            ? 'fa-solid fa-angle-left footer-arrow'
            : 'fa-solid fa-angle-right footer-arrow';
    });

    // Update close-modal position
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.style.left  = lang === 'ar' ? '1.5rem' : 'auto';
        closeModal.style.right = lang === 'ar' ? 'auto'   : '1.5rem';
    }

    // Update badge positions
    document.querySelectorAll('.card-badge').forEach(badge => {
        badge.style.right = lang === 'ar' ? '12px' : 'auto';
        badge.style.left  = lang === 'ar' ? 'auto' : '12px';
    });

    // Save preference
    localStorage.setItem('lang', lang);
    currentLang = lang;
}

// ============================================================
//  DOMContentLoaded — all existing logic + lang init
// ============================================================
document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize AOS
    AOS.init({
        once: true,
        offset: 80,
        duration: 750,
        easing: 'ease-out-cubic',
    });

    // 2. Apply saved / default language
    applyLanguage(currentLang);

    // 3. Language Toggle Button
    document.getElementById('langToggle').addEventListener('click', () => {
        const newLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage(newLang);
    });

    // 4. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);

        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            backToTop.classList.toggle('visible', window.scrollY > 400);
        }
    });

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-item');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${entry.target.id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, { root: null, rootMargin: '-30% 0px -60% 0px', threshold: 0 });

    sections.forEach(sec => sectionObserver.observe(sec));

    // 5. Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.className = navLinks.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
    }

    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (hamburger) hamburger.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // 6. Product Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                const match = filterValue === 'all' || card.getAttribute('data-category') === filterValue;
                if (match) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 30);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.85)';
                    setTimeout(() => {
                        if (card.style.opacity === '0') card.style.display = 'none';
                    }, 380);
                }
            });
        });
    });

    // 7. Modal
    const modal = document.getElementById('quoteModal');
    const closeBtnEl = document.querySelector('.close-modal');
    const quoteBtns = document.querySelectorAll('.quote-btn');
    const quoteProductInput = document.getElementById('quoteProduct');

    const openModal = (productName) => {
        if (quoteProductInput) quoteProductInput.value = productName;
        modal.style.display = 'flex';
        modal.style.alignItems = 'flex-start';
        setTimeout(() => modal.classList.add('show'), 10);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }, 320);
    };

    quoteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const productName = card.querySelector('h3').innerText;
            openModal(productName);
        });
    });

    if (closeBtnEl) closeBtnEl.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
    });

    // 8. Form Submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalHTML = btn.innerHTML;
            const t = translations[currentLang];

            btn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${t.form_sending}`;
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = `<i class="fa-solid fa-check"></i> ${t.form_success}`;
                btn.style.background = 'linear-gradient(135deg, #1db954, #17a244)';
                form.reset();

                setTimeout(() => {
                    btn.innerHTML = originalHTML;
                    btn.style.background = '';
                    btn.disabled = false;
                    if (form.id === 'quoteForm') closeModal();
                }, 2200);
            }, 1600);
        });
    });

    // 9. Stats Counter Animation
    const animateCounter = (el, target) => {
        const arabicNums = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
        let current = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        const toArabic = (n) => String(Math.floor(n)).split('').map(d => arabicNums[parseInt(d)] || d).join('');

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = currentLang === 'ar' ? toArabic(current) : Math.floor(current).toLocaleString();
        }, 16);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numEl = entry.target.querySelector('.stat-number');
                const target = parseInt(numEl.getAttribute('data-target'));
                if (target && !numEl.dataset.animated) {
                    numEl.dataset.animated = 'true';
                    animateCounter(numEl, target);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-card').forEach(card => statsObserver.observe(card));

    // 10. Back to Top
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

});

// ============================================================
//  Admin Dashboard Logic
// ============================================================
const adminDB = {
    products:   JSON.parse(localStorage.getItem('waraq_products')   || '[]'),
    employees:  JSON.parse(localStorage.getItem('waraq_employees')  || '[]'),
    attendance: JSON.parse(localStorage.getItem('waraq_attendance') || '[]'),
};

function adminSave() {
    localStorage.setItem('waraq_products',   JSON.stringify(adminDB.products));
    localStorage.setItem('waraq_employees',  JSON.stringify(adminDB.employees));
    localStorage.setItem('waraq_attendance', JSON.stringify(adminDB.attendance));
    adminUpdateStats();
}

function adminUpdateStats() {
    document.getElementById('totalProducts').textContent  = adminDB.products.length;
    document.getElementById('totalEmployees').textContent = adminDB.employees.length;
    const today = new Date().toISOString().split('T')[0];
    const present = adminDB.attendance.filter(a => a.date === today && a.status === 'present').length;
    document.getElementById('todayPresent').textContent = present;
    const dateEl = document.getElementById('todayDate');
    if (dateEl) dateEl.textContent = new Date().toLocaleDateString('ar-EG', {day:'numeric', month:'short', year:'numeric'});
}

function adminShowToast(msg) {
    const t = document.getElementById('adminToast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

function adminTab(name) {
    document.querySelectorAll('.admin-tab').forEach((btn, i) => {
        const panels = ['products','employees','attendance'];
        btn.classList.toggle('active', panels[i] === name);
    });
    document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('admin-panel-' + name).classList.add('active');
    if (name === 'attendance') adminPopulateEmpSelects();
}

const catAr = { kraft: 'كرافت', packaging: 'تغليف', recycled: 'معاد تدويره', specialty: 'خاص' };
const catEn = { kraft: 'Kraft',  packaging: 'Packaging', recycled: 'Recycled', specialty: 'Specialty' };
const statusAr = { present: 'حاضر', absent: 'غائب', late: 'متأخر' };
const statusEn = { present: 'Present', absent: 'Absent', late: 'Late' };

function adminAddProduct() {
    const name = document.getElementById('ap-name').value.trim();
    if (!name) { adminShowToast('من فضلك أدخل اسم المنتج'); return; }
    adminDB.products.push({
        id:    Date.now(),
        name,
        cat:   document.getElementById('ap-cat').value,
        spec:  document.getElementById('ap-spec').value,
        price: document.getElementById('ap-price').value,
        desc:  document.getElementById('ap-desc').value,
        date:  new Date().toLocaleDateString('ar-EG'),
    });
    adminSave();
    ['ap-name','ap-spec','ap-price','ap-desc'].forEach(id => document.getElementById(id).value = '');
    adminRenderProducts();
    adminShowToast('✔ تم إضافة المنتج بنجاح');
}

function adminDeleteProduct(id) {
    adminDB.products = adminDB.products.filter(p => p.id !== id);
    adminSave();
    adminRenderProducts();
    adminShowToast('تم حذف المنتج');
}

function adminRenderProducts() {
    const q    = (document.getElementById('ap-search') ? document.getElementById('ap-search').value : '').toLowerCase();
    const list = adminDB.products.filter(p => p.name.includes(q) || (p.desc || '').toLowerCase().includes(q));
    const el   = document.getElementById('admin-product-table');
    if (!el) return;
    const isAr = currentLang === 'ar';
    if (!list.length) { el.innerHTML = `<p class="admin-empty">${isAr ? 'لا توجد منتجات بعد' : 'No products yet'}</p>`; return; }
    el.innerHTML = `<table class="admin-table">
        <thead><tr>
            <th>${isAr?'المنتج':'Product'}</th>
            <th>${isAr?'التصنيف':'Category'}</th>
            <th>${isAr?'المواصفة':'Spec'}</th>
            <th>${isAr?'السعر':'Price'}</th>
            <th>${isAr?'التاريخ':'Date'}</th>
            <th></th>
        </tr></thead>
        <tbody>${list.map(p => `<tr>
            <td><strong>${p.name}</strong>${p.desc ? `<br><small>${p.desc.substring(0,60)}</small>` : ''}</td>
            <td><span class="admin-badge admin-badge-${p.cat}">${isAr ? (catAr[p.cat]||p.cat) : (catEn[p.cat]||p.cat)}</span></td>
            <td>${p.spec || '—'}</td>
            <td>${p.price ? p.price + (isAr?' ج.م':' EGP') : '—'}</td>
            <td class="admin-muted">${p.date}</td>
            <td><button class="admin-btn-del" onclick="adminDeleteProduct(${p.id})"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`).join('')}</tbody>
    </table>`;
}

function adminAddEmployee() {
    const name = document.getElementById('ae-name').value.trim();
    if (!name) { adminShowToast('من فضلك أدخل اسم الموظف'); return; }
    adminDB.employees.push({
        id:    Date.now(),
        name,
        role:  document.getElementById('ae-role').value,
        dept:  document.getElementById('ae-dept').value,
        phone: document.getElementById('ae-phone').value,
        date:  new Date().toLocaleDateString('ar-EG'),
    });
    adminSave();
    ['ae-name','ae-role','ae-phone'].forEach(id => document.getElementById(id).value = '');
    adminRenderEmployees();
    adminShowToast('✔ تم إضافة الموظف بنجاح');
}

function adminDeleteEmployee(id) {
    adminDB.employees = adminDB.employees.filter(e => e.id !== id);
    adminSave();
    adminRenderEmployees();
    adminShowToast('تم حذف الموظف');
}

function adminRenderEmployees() {
    const q    = (document.getElementById('ae-search') ? document.getElementById('ae-search').value : '').toLowerCase();
    const list = adminDB.employees.filter(e => e.name.includes(q) || (e.role||'').toLowerCase().includes(q) || (e.dept||'').includes(q));
    const el   = document.getElementById('admin-employee-table');
    if (!el) return;
    const isAr = currentLang === 'ar';
    if (!list.length) { el.innerHTML = `<p class="admin-empty">${isAr ? 'لا يوجد موظفون بعد' : 'No employees yet'}</p>`; return; }
    el.innerHTML = `<table class="admin-table">
        <thead><tr>
            <th>${isAr?'الاسم':'Name'}</th>
            <th>${isAr?'الوظيفة':'Role'}</th>
            <th>${isAr?'القسم':'Dept'}</th>
            <th>${isAr?'الهاتف':'Phone'}</th>
            <th>${isAr?'تاريخ الإضافة':'Added'}</th>
            <th></th>
        </tr></thead>
        <tbody>${list.map(e => `<tr>
            <td><strong>${e.name}</strong></td>
            <td>${e.role||'—'}</td>
            <td><span class="admin-badge admin-badge-packaging">${e.dept||'—'}</span></td>
            <td style="direction:ltr;text-align:right">${e.phone||'—'}</td>
            <td class="admin-muted">${e.date}</td>
            <td><button class="admin-btn-del" onclick="adminDeleteEmployee(${e.id})"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`).join('')}</tbody>
    </table>`;
}

function adminPopulateEmpSelects() {
    const opts = adminDB.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
    const isAr = currentLang === 'ar';
    const empSel = document.getElementById('aa-emp');
    const filterSel = document.getElementById('att-filter-emp');
    if (empSel)    empSel.innerHTML    = `<option value="">${isAr?'اختر موظف...':'Select employee...'}</option>` + opts;
    if (filterSel) filterSel.innerHTML = `<option value="">${isAr?'الكل':'All'}</option>` + opts;
}

function adminAddAttendance() {
    const empId = document.getElementById('aa-emp').value;
    const date  = document.getElementById('aa-date').value;
    if (!empId || !date) { adminShowToast('من فضلك اختر الموظف والتاريخ'); return; }
    if (adminDB.attendance.find(a => a.empId == empId && a.date === date)) {
        adminShowToast('تم تسجيل حضور هذا الموظف في هذا اليوم بالفعل'); return;
    }
    const emp = adminDB.employees.find(e => e.id == empId);
    adminDB.attendance.push({
        id:      Date.now(),
        empId,
        empName: emp.name,
        date,
        status:  document.getElementById('aa-status').value,
        time:    document.getElementById('aa-time').value,
        notes:   document.getElementById('aa-notes').value,
    });
    adminSave();
    document.getElementById('aa-emp').value   = '';
    document.getElementById('aa-time').value  = '';
    document.getElementById('aa-notes').value = '';
    adminRenderAttendance();
    adminShowToast('✔ تم تسجيل الحضور بنجاح');
}

function adminDeleteAttendance(id) {
    adminDB.attendance = adminDB.attendance.filter(a => a.id !== id);
    adminSave();
    adminRenderAttendance();
    adminShowToast('تم حذف السجل');
}

function adminRenderAttendance() {
    const empF  = document.getElementById('att-filter-emp') ? document.getElementById('att-filter-emp').value : '';
    const stF   = document.getElementById('att-filter-status') ? document.getElementById('att-filter-status').value : '';
    const isAr  = currentLang === 'ar';
    let list = [...adminDB.attendance].reverse();
    if (empF) list = list.filter(a => a.empId == empF);
    if (stF)  list = list.filter(a => a.status === stF);
    const el = document.getElementById('admin-attendance-table');
    if (!el) return;
    if (!list.length) { el.innerHTML = `<p class="admin-empty">${isAr ? 'لا توجد سجلات حضور' : 'No attendance records'}</p>`; return; }
    el.innerHTML = `<table class="admin-table">
        <thead><tr>
            <th>${isAr?'الموظف':'Employee'}</th>
            <th>${isAr?'التاريخ':'Date'}</th>
            <th>${isAr?'الحالة':'Status'}</th>
            <th>${isAr?'وقت الوصول':'Arrival'}</th>
            <th>${isAr?'ملاحظات':'Notes'}</th>
            <th></th>
        </tr></thead>
        <tbody>${list.map(a => `<tr>
            <td>${a.empName}</td>
            <td>${a.date}</td>
            <td><span class="admin-badge admin-badge-${a.status}">${isAr ? statusAr[a.status] : statusEn[a.status]}</span></td>
            <td style="direction:ltr;text-align:right">${a.time||'—'}</td>
            <td class="admin-muted">${a.notes||'—'}</td>
            <td><button class="admin-btn-del" onclick="adminDeleteAttendance(${a.id})"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`).join('')}</tbody>
    </table>`;
}

document.addEventListener('DOMContentLoaded', () => {
    adminUpdateStats();
    adminRenderProducts();
    adminRenderEmployees();
    const dateInput = document.getElementById('aa-date');
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
});
