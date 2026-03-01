/**
 * Internationalization (i18n) Configuration
 * Supports English and Chinese translations
 */

const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      products: 'Products',
      about: 'About',
      contact: 'Contact'
    },
    // Footer
    footer: {
      aboutUs: 'About Us',
      aboutDesc: 'Leading provider of high-quality industrial products and solutions worldwide.',
      quickLinks: 'Quick Links',
      contactInfo: 'Contact Info',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
      followUs: 'Follow Us',
      allRightsReserved: 'All rights reserved.',
      adminLogin: 'Admin Login'
    },
    // Home Page
    home: {
      heroTitle: 'Welcome to Our B2B Product Exhibition',
      heroSubtitle: 'Your trusted partner for high-quality industrial products and innovative solutions worldwide',
      browseProducts: 'Browse Products',
      contactUs: 'Contact Us',
      aboutTitle: 'About Our Company',
      aboutDesc: 'We are a leading manufacturer and supplier of high-quality industrial products. With over 20 years of experience, we serve clients across the globe with innovative solutions and exceptional customer service. Our commitment to quality and reliability has made us a trusted partner in the industry.',
      whyChooseUs: 'Why Choose Us',
      premiumQuality: 'Premium Quality',
      premiumQualityDesc: 'All products undergo strict quality control and meet international standards.',
      globalReach: 'Global Reach',
      globalReachDesc: 'Serving customers in over 50 countries with reliable logistics and support.',
      expertService: 'Expert Service',
      expertServiceDesc: 'Professional team ready to provide customized solutions for your needs.',
      fastDelivery: 'Fast Delivery',
      fastDeliveryDesc: 'Efficient supply chain management ensures quick turnaround and on-time delivery.',
      featuredProducts: 'Featured Products',
      viewAllProducts: 'View All Products',
      noDescription: 'No description available',
      noFeaturedProducts: 'No featured products available.',
      unableToLoad: 'Unable to load products. Please try again later.'
    },
    // Products Page
    products: {
      title: 'Our Products',
      subtitle: 'Explore our comprehensive range of high-quality products',
      category: 'Category',
      allCategories: 'All Categories',
      searchPlaceholder: 'Search products...',
      search: 'Search',
      general: 'General',
      viewDetails: 'View Details',
      noResults: 'No products found matching your criteria.',
      unableToLoad: 'Unable to load products. Please try again later.'
    },
    // Product Detail Page
    productDetail: {
      home: 'Home',
      products: 'Products',
      sendInquiry: 'Send Inquiry',
      productDescription: 'Product Description',
      noDescription: 'No detailed description available',
      specifications: 'Specifications',
      yourName: 'Your Name',
      email: 'Email',
      company: 'Company',
      phone: 'Phone',
      country: 'Country',
      message: 'Message',
      send: 'Send Inquiry',
      cancel: 'Cancel',
      required: '*',
      inquirySent: 'Inquiry sent successfully! We will contact you soon.',
      inquiryFailed: 'Failed to send inquiry. Please try again.',
      productNotFound: 'Product not found.',
      failedToLoad: 'Failed to load product.',
      unableToLoad: 'Unable to load product details. Please try again later.'
    },
    // About Page
    about: {
      title: 'About Our Company',
      subtitle: 'Learn more about our journey, values, and commitment to excellence',
      whoWeAre: 'Who We Are',
      intro1: 'Founded in 2000, our company has grown to become a leading provider of high-quality industrial products and solutions. With over two decades of experience, we serve clients across 50+ countries worldwide.',
      intro2: 'Our commitment to innovation, quality, and customer satisfaction has earned us recognition as an industry leader. We continuously invest in research and development to deliver cutting-edge solutions that meet the evolving needs of our customers.',
      intro3: 'We pride ourselves on our professional team of experts who are dedicated to providing exceptional service and support to our clients worldwide.',
      quickFacts: 'Quick Facts',
      founded: 'Founded',
      employees: 'Employees',
      countriesServed: 'Countries Served',
      annualProduction: 'Annual Production',
      units: 'units',
      certifications: 'Certifications',
      coreValues: 'Our Core Values',
      qualityFirst: 'Quality First',
      qualityDesc: 'We never compromise on quality. Every product undergoes rigorous testing to ensure it meets the highest international standards.',
      innovation: 'Innovation',
      innovationDesc: 'Continuous innovation drives us forward. We invest heavily in R&D to develop cutting-edge solutions for our customers.',
      customerFocus: 'Customer Focus',
      customerFocusDesc: 'Our customers are at the heart of everything we do. We build long-term partnerships based on trust and mutual success.',
      sustainability: 'Sustainability',
      sustainabilityDesc: 'We are committed to sustainable practices and environmental responsibility. Our operations prioritize eco-friendly processes and long-term environmental stewardship.',
      ourJourney: 'Our Journey',
      foundation: 'Foundation',
      foundationDesc: 'Company established with a vision to provide quality industrial products.',
      internationalExpansion: 'International Expansion',
      internationalExpansionDesc: 'Began exporting products to international markets.',
      isoCertification: 'ISO Certification',
      isoCertificationDesc: 'Achieved ISO 9001 certification for quality management.',
      innovationCenter: 'Innovation Center',
      innovationCenterDesc: 'Opened state-of-the-art research and development center.',
      globalLeader: 'Global Leader',
      globalLeaderDesc: 'Recognized as a global leader in the industry, serving 50+ countries.',
      certificationsAwards: 'Certifications & Awards',
      iso9001: 'ISO 9001:2015',
      iso9001Desc: 'Quality Management System certification ensuring consistent product quality and customer satisfaction.',
      ceCertification: 'CE Certification',
      ceCertificationDesc: 'European conformity marking indicating compliance with health, safety, and environmental standards.',
      sgsCertified: 'SGS Certified',
      sgsCertifiedDesc: 'Third-party verification of product quality and compliance with international standards.',
      industryExcellence: 'Industry Excellence Award',
      industryExcellenceDesc: 'Recognition for outstanding contribution to the industry and innovation excellence.'
    },
    // Contact Page
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in touch with us - we\'d love to hear from you!',
      getInTouch: 'Get In Touch',
      intro: 'Have a question or want to learn more about our products? We\'re here to help. Fill out the form or use our contact information below.',
      address: 'Address',
      email: 'Email',
      phone: 'Phone',
      businessHours: 'Business Hours',
      monday: 'Monday - Friday: 9:00 AM - 6:00 PM',
      saturday: 'Saturday: 10:00 AM - 4:00 PM',
      sunday: 'Sunday: Closed',
      followUs: 'Follow Us',
      sendMessage: 'Send Us a Message',
      yourName: 'Your Name',
      emailAddress: 'Email Address',
      company: 'Company',
      phoneNumber: 'Phone Number',
      country: 'Country',
      subject: 'Subject',
      selectSubject: 'Select a subject...',
      productInquiry: 'Product Inquiry',
      quoteRequest: 'Quote Request',
      technicalSupport: 'Technical Support',
      partnership: 'Partnership Opportunity',
      other: 'Other',
      message: 'Message',
      messagePlaceholder: 'Tell us how we can help you...',
      send: 'Send Message',
      required: '*',
      sending: 'Sending...',
      thankYou: 'Thank you for contacting us! We will respond shortly.',
      failed: 'Failed to send message. Please try again or contact us directly.',
      invalidEmail: 'Please enter a valid email address.'
    },
    // Admin Login
    adminLogin: {
      title: 'Admin Portal',
      subtitle: 'Sign in to manage your B2B website',
      username: 'Username',
      password: 'Password',
      usernamePlaceholder: 'Enter your username',
      passwordPlaceholder: 'Enter your password',
      signIn: 'Sign In',
      signingIn: 'Signing in...',
      defaultCredentials: 'Default credentials: admin123 / admin123',
      backToWebsite: 'Back to Website',
      loginSuccess: 'Login successful! Redirecting...',
      loginFailed: 'Invalid username or password'
    },
    // Common
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      close: 'Close'
    }
  },
  zh: {
    // 导航
    nav: {
      home: '首页',
      products: '产品',
      about: '关于我们',
      contact: '联系我们'
    },
    // 页脚
    footer: {
      aboutUs: '关于我们',
      aboutDesc: '全球领先的优质工业产品和解决方案提供商',
      quickLinks: '快速链接',
      contactInfo: '联系方式',
      email: '邮箱',
      phone: '电话',
      address: '地址',
      followUs: '关注我们',
      allRightsReserved: '版权所有',
      adminLogin: '管理员登录'
    },
    // 首页
    home: {
      heroTitle: '欢迎来到我们的B2B产品展示平台',
      heroSubtitle: '您值得信赖的优质工业产品和创新解决方案合作伙伴',
      browseProducts: '浏览产品',
      contactUs: '联系我们',
      aboutTitle: '关于我们公司',
      aboutDesc: '我们是一家领先的优质工业产品制造商和供应商。拥有超过20年的经验，我们为全球客户提供创新解决方案和卓越的客户服务。我们对质量和可靠性的承诺使我们成为行业内值得信赖的合作伙伴。',
      whyChooseUs: '为什么选择我们',
      premiumQuality: '优质品质',
      premiumQualityDesc: '所有产品均经过严格的质量控制，符合国际标准。',
      globalReach: '全球覆盖',
      globalReachDesc: '为超过50个国家的客户提供可靠的物流和支持服务。',
      expertService: '专业服务',
      expertServiceDesc: '专业团队随时为您提供定制化解决方案。',
      fastDelivery: '快速交付',
      fastDeliveryDesc: '高效的供应链管理确保快速周转和准时交付。',
      featuredProducts: '精选产品',
      viewAllProducts: '查看全部产品',
      noDescription: '暂无描述',
      noFeaturedProducts: '暂无精选产品',
      unableToLoad: '无法加载产品，请稍后重试。'
    },
    // 产品页面
    products: {
      title: '我们的产品',
      subtitle: '探索我们全面的优质产品系列',
      category: '分类',
      allCategories: '全部分类',
      searchPlaceholder: '搜索产品...',
      search: '搜索',
      general: '通用',
      viewDetails: '查看详情',
      noResults: '未找到符合条件的产品。',
      unableToLoad: '无法加载产品，请稍后重试。'
    },
    // 产品详情页
    productDetail: {
      home: '首页',
      products: '产品',
      sendInquiry: '发送询盘',
      productDescription: '产品描述',
      noDescription: '暂无详细描述',
      specifications: '产品规格',
      yourName: '您的姓名',
      email: '邮箱',
      company: '公司',
      phone: '电话',
      country: '国家',
      message: '留言',
      send: '发送询盘',
      cancel: '取消',
      required: '*',
      inquirySent: '询盘发送成功！我们将尽快与您联系。',
      inquiryFailed: '发送询盘失败，请重试。',
      productNotFound: '未找到产品。',
      failedToLoad: '加载产品失败。',
      unableToLoad: '无法加载产品详情，请稍后重试。'
    },
    // 关于页面
    about: {
      title: '关于我们公司',
      subtitle: '了解更多关于我们的历程、价值观和卓越承诺',
      whoWeAre: '我们是谁',
      intro1: '公司成立于2000年，现已发展成为优质工业产品和解决方案的领先供应商。凭借二十多年的经验，我们为全球50多个国家的客户提供服务。',
      intro2: '我们对创新、质量和客户满意度的承诺使我们成为行业领导者。我们持续投资研发，提供满足客户不断发展需求的尖端解决方案。',
      intro3: '我们为拥有专业的专家团队而自豪，他们致力于为全球客户提供卓越的服务和支持。',
      quickFacts: '公司概况',
      founded: '成立时间',
      employees: '员工人数',
      countriesServed: '服务国家',
      annualProduction: '年产量',
      units: '台',
      certifications: '认证资质',
      coreValues: '我们的核心价值观',
      qualityFirst: '质量第一',
      qualityDesc: '我们从不在质量上妥协。每件产品都经过严格测试，确保符合最高的国际标准。',
      innovation: '创新',
      innovationDesc: '持续创新驱动我们前进。我们大力投资研发，为客户开发尖端解决方案。',
      customerFocus: '客户至上',
      customerFocusDesc: '客户是我们一切工作的核心。我们建立基于信任和共同成功的长期合作伙伴关系。',
      sustainability: '可持续发展',
      sustainabilityDesc: '我们致力于可持续发展实践和环境责任。我们的运营优先考虑环保流程和长期环境管理。',
      ourJourney: '我们的历程',
      foundation: '公司成立',
      foundationDesc: '怀着提供优质工业产品的愿景成立公司。',
      internationalExpansion: '国际化扩张',
      internationalExpansionDesc: '开始向国际市场出口产品。',
      isoCertification: 'ISO认证',
      isoCertificationDesc: '获得ISO 9001质量管理认证。',
      innovationCenter: '创新中心',
      innovationCenterDesc: '开设最先进的研发中心。',
      globalLeader: '全球领导者',
      globalLeaderDesc: '被公认为行业全球领导者，服务50多个国家。',
      certificationsAwards: '认证与奖项',
      iso9001: 'ISO 9001:2015',
      iso9001Desc: '质量管理体系认证，确保产品质量一致和客户满意度。',
      ceCertification: 'CE认证',
      ceCertificationDesc: '欧洲合格标志，表明符合健康、安全和环境标准。',
      sgsCertified: 'SGS认证',
      sgsCertifiedDesc: '第三方验证产品质量并符合国际标准。',
      industryExcellence: '行业卓越奖',
      industryExcellenceDesc: '表彰对行业的杰出贡献和创新卓越。'
    },
    // 联系页面
    contact: {
      title: '联系我们',
      subtitle: '与我们取得联系 - 我们很乐意听到您的声音！',
      getInTouch: '联系方式',
      intro: '有问题或想了解更多关于我们产品的信息？我们随时为您服务。请填写表单或使用下面的联系信息。',
      address: '地址',
      email: '邮箱',
      phone: '电话',
      businessHours: '营业时间',
      monday: '周一至周五：上午9:00 - 下午6:00',
      saturday: '周六：上午10:00 - 下午4:00',
      sunday: '周日：休息',
      followUs: '关注我们',
      sendMessage: '发送消息',
      yourName: '您的姓名',
      emailAddress: '邮箱地址',
      company: '公司',
      phoneNumber: '电话号码',
      country: '国家',
      subject: '主题',
      selectSubject: '选择主题...',
      productInquiry: '产品咨询',
      quoteRequest: '报价请求',
      technicalSupport: '技术支持',
      partnership: '合作机会',
      other: '其他',
      message: '留言',
      messagePlaceholder: '告诉我们如何帮助您...',
      send: '发送消息',
      required: '*',
      sending: '发送中...',
      thankYou: '感谢您联系我们！我们将尽快回复。',
      failed: '发送消息失败。请重试或直接联系我们。',
      invalidEmail: '请输入有效的邮箱地址。'
    },
    // 管理员登录
    adminLogin: {
      title: '管理员门户',
      subtitle: '登录以管理您的B2B网站',
      username: '用户名',
      password: '密码',
      usernamePlaceholder: '请输入用户名',
      passwordPlaceholder: '请输入密码',
      signIn: '登录',
      signingIn: '登录中...',
      defaultCredentials: '默认凭据：admin123 / admin123',
      backToWebsite: '返回网站',
      loginSuccess: '登录成功！正在跳转...',
      loginFailed: '用户名或密码无效'
    },
    // 通用
    common: {
      loading: '加载中...',
      error: '错误',
      success: '成功',
      close: '关闭'
    }
  }
};

class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('language') || 'en';
    this.translations = translations;
  }

  setLanguage(lang) {
    if (this.translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('language', lang);
      this.updatePageContent();
      return true;
    }
    return false;
  }

  getLanguage() {
    return this.currentLang;
  }

  t(key) {
    const keys = key.split('.');
    let value = this.translations[this.currentLang];

    for (const k of keys) {
      value = value[k];
      if (!value) return key;
    }

    return value;
  }

  updatePageContent() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = this.t(key);

      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        if (element.placeholder !== undefined) {
          element.placeholder = translation;
        }
      } else {
        element.textContent = translation;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(element => {
      const key = element.getAttribute('data-i18n-html');
      element.innerHTML = this.t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      element.placeholder = this.t(key);
    });

    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang: this.currentLang } }));
  }
}

const i18n = new I18n();

if (typeof window !== 'undefined') {
  window.i18n = i18n;
}
