import React, { useState, useEffect } from 'react';
import menuItems from './data/menu.json';
import './App.css';

const FOUNDER_IMAGE_URL = "https://i.postimg.cc/SxgzNB50/Whats-App-Image-2026-08-26-at-12-43-04-PM.jpg";

function App() {
  const [selectedCategory, setSelectedCategory] = useState('Hot Drinks');
  const [cart, setCart] = useState([]);
  const [justAdded, setJustAdded] = useState({});
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isCategoryDrawerOpen, setIsCategoryDrawerOpen] = useState(false);
  const [isTrackOrdersModalOpen, setIsTrackOrdersModalOpen] = useState(false);
  
  // Checkout & Ordering States
  const [orderType, setOrderType] = useState('Dine In');
  const [takeAwaySubOption, setTakeAwaySubOption] = useState('Delivery');
  const [paymentMethod, setPaymentMethod] = useState('Cash at Counter');
  const [tableSeats, setTableSeats] = useState(1);
  const [address, setAddress] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Active Orders State
  const [activeOrders, setActiveOrders] = useState([]);

  // Contact Form State
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactData, setContactData] = useState({ name: '', email: '', message: '' });

  // Customization State
  const [customizingItem, setCustomizingItem] = useState(null);
  const [editingCartKey, setEditingCartKey] = useState(null);

  // Drink Customization Options
  const [drinkCustom, setDrinkCustom] = useState({
    milk: { name: 'Full Fat Milk', price: 0 },
    sugar: { name: 'Brown Sugar', price: 0 },
    cream: { name: 'Regular Cream', price: 0 },
    drizzle: { name: 'No Drizzle', price: 0 },
    prepStyle: 'Poured',
    addons: []
  });

  // Pizza Customization Options
  const [pizzaCustom, setPizzaCustom] = useState({
    bakingMethod: { name: 'Wood-Fired Brick Oven', price: 0 },
    crust: { name: 'Hand-Tossed Sourdough', price: 0 },
    cheese: { name: 'Standard Mozzarella', price: 0 },
    extraToppings: []
  });

  const categories = [
    { name: 'Hot Drinks', icon: '☕' },
    { name: 'Cold Drinks', icon: '🧋' },
    { name: 'Pizza', icon: '🍕' },
    { name: 'Snacks', icon: '🍟' },
    { name: 'Pastries', icon: '🥐' },
    { name: 'Ice Cream', icon: '🍨' }
  ];

  const branches = [
    { city: 'Guindy', tag: 'Chennai Flagship', address: 'Olympia Tech Park Road, Guindy, Chennai', hours: '7:00 AM - 11:00 PM' },
    { city: 'Pondy', tag: 'French Quarter Bistro', address: 'Romain Rolland Street, White Town, Puducherry', hours: '6:30 AM - 11:00 PM' },
    { city: 'Coimbatore', tag: 'Artisan Roastery', address: 'Race Course Road, Gopalapuram, Coimbatore', hours: '7:00 AM - 11:30 PM' },
    { city: 'Pollachi', tag: 'Green Valley Lounge', address: 'New Scheme Road, Pollachi', hours: '7:00 AM - 10:30 PM' },
    { city: 'Salem', tag: 'Urban Coffee Hub', address: 'Saradha College Road, Fairlands, Salem', hours: '7:00 AM - 11:00 PM' }
  ];

  const testimonials = [
    {
      name: 'Aravind Krishnan',
      location: 'Coimbatore',
      quote: 'The single-origin pour-overs and wood-fired sourdough pizzas at Brew-Bro set a benchmark. The ambiance is pure sophistication.',
      rating: 5
    },
    {
      name: 'Pooja Sundaram',
      location: 'Chennai (Guindy)',
      quote: 'Best cortado in town! Customizing milk density and syrups right from the interface makes picking up orders completely frictionless.',
      rating: 5
    },
    {
      name: 'Jerome David',
      location: 'Pondicherry',
      quote: 'The butter croissants and cold brew tonic during sunset at White Town are unforgettable. A true culinary masterstroke.',
      rating: 5
    }
  ];

  const possibleSeats = [
    'Rooftop Table 21 (Panoramic View)',
    'Side Cross Corner 14 (Cozy Lounge)',
    'Balcony Bay 08 (Breeze View)',
    'Espresso Bar Counter Seat 03',
    'Garden Patio 04 (Open Air)',
    'Heritage Atrium Booth 11'
  ];

  // Specific Payment Lists
  const dineInPaymentOptions = [
    'Cash at Counter',
    'Debit / Credit Card',
    'Unified Payments Interface (UPI) / Online Payment'
  ];

  const takeAwayPickupPaymentOptions = [
    'Pay at Counter (Cash / Card)',
    'Unified Payments Interface (UPI) / Online Payment'
  ];

  const takeAwayDeliveryPaymentOptions = [
    'Cash On Delivery (COD)',
    'Debit / Credit Card',
    'Unified Payments Interface (UPI) / Online Payment'
  ];

  let activePaymentOptions = dineInPaymentOptions;
  if (orderType === 'Take Away') {
    activePaymentOptions = takeAwaySubOption === 'Pickup' ? takeAwayPickupPaymentOptions : takeAwayDeliveryPaymentOptions;
  }

  // Live Timer Countdown for Active Orders
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setActiveOrders((prevOrders) =>
        prevOrders.map((ord) => {
          if (ord.secondsRemaining > 0) {
            return { ...ord, secondsRemaining: ord.secondsRemaining - 1 };
          }
          return ord;
        })
      );
    }, 1000);
    return () => clearInterval(timerInterval);
  }, []);

  const handleOrderTypeSwitch = (type) => {
    setOrderType(type);
    if (type === 'Dine In') {
      setPaymentMethod('Cash at Counter');
    } else {
      if (takeAwaySubOption === 'Pickup') {
        setPaymentMethod('Pay at Counter (Cash / Card)');
      } else {
        setPaymentMethod('Cash On Delivery (COD)');
      }
    }
  };

  const handleTakeAwaySubSwitch = (sub) => {
    setTakeAwaySubOption(sub);
    if (sub === 'Pickup') {
      setPaymentMethod('Pay at Counter (Cash / Card)');
    } else {
      setPaymentMethod('Cash On Delivery (COD)');
    }
  };

  const handleCategorySelectFromSide = (catName) => {
    setSelectedCategory(catName);
    setIsCategoryDrawerOpen(false);
    const catalogElem = document.getElementById('menu-catalog');
    if (catalogElem) {
      catalogElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const milkOptions = [
    { name: 'Full Fat Milk', price: 0 },
    { name: 'Low Fat Milk', price: 0 },
    { name: 'Oat Milk', price: 30 },
    { name: 'Almond Milk', price: 30 },
    { name: 'Soy Milk', price: 25 },
    { name: 'Coconut Milk', price: 25 }
  ];

  const sugarOptions = [
    { name: 'Brown Sugar', price: 0 },
    { name: 'Regular Sugar', price: 0 },
    { name: 'Less Sugar', price: 0 },
    { name: 'Extra Sugar', price: 0 },
    { name: 'Sugar-Free', price: 0 },
    { name: 'No Sugar', price: 0 }
  ];

  const creamOptions = [
    { name: 'No Cream', price: 0 },
    { name: 'Regular Cream', price: 0 },
    { name: 'Extra Cream', price: 15 },
    { name: 'Whipped Cream', price: 20 }
  ];

  const drizzleOptions = [
    { name: 'No Drizzle', price: 0 },
    { name: 'Chocolate Drizzle', price: 15 },
    { name: 'Caramel Drizzle', price: 15 },
    { name: 'Vanilla Drizzle', price: 15 },
    { name: 'Hazelnut Drizzle', price: 20 }
  ];

  const addonOptions = [
    { name: 'Extra Espresso Shot', price: 40 },
    { name: 'Chocolate Chips', price: 20 },
    { name: 'Caramel', price: 15 },
    { name: 'Vanilla', price: 15 },
    { name: 'Hazelnut', price: 20 },
    { name: 'Cinnamon', price: 10 },
    { name: 'Extra Ice', price: 0 }
  ];

  const pizzaBakingOptions = [
    { name: 'Wood-Fired Brick Oven', price: 0 },
    { name: 'Stonebaked High-Heat Oven', price: 0 }
  ];

  const pizzaCrustOptions = [
    { name: 'Hand-Tossed Sourdough', price: 0 },
    { name: 'Thin & Crispy Roman Base', price: 0 },
    { name: 'Cheese Stuffed Crust', price: 50 },
    { name: 'Gluten-Free Base', price: 40 }
  ];

  const pizzaCheeseOptions = [
    { name: 'Standard Mozzarella', price: 0 },
    { name: 'Extra Mozzarella Blend', price: 30 },
    { name: 'Fresh Creamy Bocconcini', price: 45 },
    { name: 'Dairy-Free Vegan Cheese', price: 40 }
  ];

  const pizzaToppingOptions = [
    { name: 'Black Olives & Jalapenos', price: 25 },
    { name: 'Roasted Garlic & Basil', price: 20 },
    { name: 'Sautéed Truffle Mushrooms', price: 35 },
    { name: 'Sun-Dried Tomatoes & Feta', price: 30 }
  ];

  const isBeverage = (cat) => cat === 'Hot Drinks' || cat === 'Cold Drinks';
  const isPizza = (cat) => cat === 'Pizza';

  const filteredItems = (menuItems || []).filter((item) => {
    const matchesCategory = selectedCategory === item.category;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryCount = (catName) => {
    return (menuItems || []).filter(item => item.category === catName).length;
  };

  const openCustomizeModal = (item, cartKeyToEdit = null) => {
    setCustomizingItem(item);
    setEditingCartKey(cartKeyToEdit);

    if (cartKeyToEdit) {
      const existing = cart.find((i) => i.key === cartKeyToEdit);
      if (existing && existing.customization) {
        if (isPizza(item.category)) {
          setPizzaCustom(existing.customization);
        } else {
          setDrinkCustom(existing.customization);
        }
        return;
      }
    }

    if (isPizza(item.category)) {
      setPizzaCustom({
        bakingMethod: { name: 'Wood-Fired Brick Oven', price: 0 },
        crust: { name: 'Hand-Tossed Sourdough', price: 0 },
        cheese: { name: 'Standard Mozzarella', price: 0 },
        extraToppings: []
      });
    } else {
      setDrinkCustom({
        milk: { name: 'Full Fat Milk', price: 0 },
        sugar: { name: 'Brown Sugar', price: 0 },
        cream: { name: 'Regular Cream', price: 0 },
        drizzle: { name: 'No Drizzle', price: 0 },
        prepStyle: item.category === 'Cold Drinks' ? 'Blended' : 'Poured',
        addons: []
      });
    }
  };

  const toggleDrinkAddon = (addon) => {
    setDrinkCustom((prev) => {
      const exists = prev.addons.some((a) => a.name === addon.name);
      return {
        ...prev,
        addons: exists
          ? prev.addons.filter((a) => a.name !== addon.name)
          : [...prev.addons, addon]
      };
    });
  };

  const togglePizzaTopping = (topping) => {
    setPizzaCustom((prev) => {
      const exists = prev.extraToppings.some((t) => t.name === topping.name);
      return {
        ...prev,
        extraToppings: exists
          ? prev.extraToppings.filter((t) => t.name !== topping.name)
          : [...prev.extraToppings, topping]
      };
    });
  };

  const calculateCustomizationExtra = () => {
    let extra = 0;
    if (customizingItem && isPizza(customizingItem.category)) {
      extra += pizzaCustom.bakingMethod.price;
      extra += pizzaCustom.crust.price;
      extra += pizzaCustom.cheese.price;
      extra += pizzaCustom.extraToppings.reduce((sum, t) => sum + t.price, 0);
    } else if (customizingItem) {
      extra += drinkCustom.milk.price;
      extra += drinkCustom.sugar.price;
      extra += drinkCustom.cream.price;
      extra += drinkCustom.drizzle.price;
      extra += drinkCustom.addons.reduce((sum, a) => sum + a.price, 0);
    }
    return extra;
  };

  const handleSaveCustomizationAndAdd = () => {
    const extraPrice = calculateCustomizationExtra();
    const finalPrice = customizingItem.price + extraPrice;
    
    let itemKey = '';
    let customizationData = null;

    if (isPizza(customizingItem.category)) {
      itemKey = `${customizingItem.id}-${pizzaCustom.bakingMethod.name}-${pizzaCustom.crust.name}-${pizzaCustom.cheese.name}-${pizzaCustom.extraToppings.map(t => t.name).join('_')}`;
      customizationData = { ...pizzaCustom };
    } else {
      itemKey = `${customizingItem.id}-${drinkCustom.milk.name}-${drinkCustom.sugar.name}-${drinkCustom.cream.name}-${drinkCustom.drizzle.name}-${drinkCustom.prepStyle}-${drinkCustom.addons.map(a => a.name).join('_')}`;
      customizationData = { ...drinkCustom };
    }

    setCart((prev) => {
      if (editingCartKey) {
        return prev.map((item) => {
          if (item.key === editingCartKey) {
            return {
              ...item,
              key: itemKey,
              finalPrice,
              extraPrice,
              customization: customizationData
            };
          }
          return item;
        });
      }

      const existingIndex = prev.findIndex((i) => i.key === itemKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            ...customizingItem,
            key: itemKey,
            qty: 1,
            basePrice: customizingItem.price,
            finalPrice,
            extraPrice,
            customization: customizationData
          }
        ];
      }
    });

    setJustAdded((prev) => ({ ...prev, [customizingItem.id]: true }));
    setTimeout(() => {
      setJustAdded((prev) => ({ ...prev, [customizingItem.id]: false }));
    }, 1200);

    setCustomizingItem(null);
    setEditingCartKey(null);
  };

  const handleQuickAdd = (item) => {
    const itemKey = `${item.id}`;
    setCart((prev) => {
      const existingIndex = prev.findIndex((i) => i.key === itemKey);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += 1;
        return updated;
      } else {
        return [
          ...prev,
          {
            ...item,
            key: itemKey,
            qty: 1,
            basePrice: item.price,
            finalPrice: item.price,
            extraPrice: 0,
            customization: null
          }
        ];
      }
    });

    setJustAdded((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setJustAdded((prev) => ({ ...prev, [item.id]: false }));
    }, 1200);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.key === key) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeCartItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cart.reduce((sum, item) => sum + item.finalPrice * item.qty, 0);

  // Dynamic preparation timer formula based on ordered item count
  const calculatePrepTimeSeconds = (itemCount) => {
    return Math.max(180, itemCount * 120); // 3 to 12 minutes
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const orderId = 'BB-' + Math.floor(100000 + Math.random() * 900000);
    const calculatedSeconds = calculatePrepTimeSeconds(totalCartCount);

    const newOrder = {
      id: orderId,
      items: [...cart],
      totalAmount: totalCartPrice,
      orderType: orderType,
      takeAwaySubOption: orderType === 'Take Away' ? takeAwaySubOption : null,
      paymentMethod: paymentMethod,
      customerName: customerName,
      customerPhone: customerPhone,
      address: address,
      tableSeats: tableSeats,
      allocatedSeat: orderType === 'Dine In' ? 'Allocating nearest luxury booth...' : null,
      seatAllocated: false,
      secondsRemaining: calculatedSeconds,
      totalSeconds: calculatedSeconds,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setActiveOrders((prev) => [newOrder, ...prev]);
    setIsCartModalOpen(false);
    setCart([]);
    setIsTrackOrdersModalOpen(true);

    // Automatic table seating allocation after 4 seconds
    if (orderType === 'Dine In') {
      setTimeout(() => {
        const randomSeat = possibleSeats[Math.floor(Math.random() * possibleSeats.length)];
        setActiveOrders((prev) =>
          prev.map((ord) =>
            ord.id === orderId
              ? { ...ord, allocatedSeat: randomSeat, seatAllocated: true }
              : ord
          )
        );
      }, 4000);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const formatTimer = (secs) => {
    if (secs <= 0) return '00:00 (Ready to Serve)';
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')} mins`;
  };

  return (
    <div className="cafe-app">
      {/* 1. Header Navigation */}
      <header className="header-nav">
        <div className="brand-logo-text">
          Brew-Bro<span className="dot-accent">.</span>
        </div>

        <nav className="nav-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#founder" className="nav-link">Founder</a>
          <a href="#branches" className="nav-link">Branches</a>
          <a href="#menu-catalog" className="nav-link">Products</a>
          <button
            type="button"
            className="nav-link nav-orders-link-btn"
            onClick={() => setIsTrackOrdersModalOpen(true)}
          >
            Track Orders {activeOrders.length > 0 && `(${activeOrders.length})`}
          </button>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="nav-right-controls">
          <button
            className="cart-nav-btn"
            onClick={() => totalCartCount > 0 && setIsCartModalOpen(true)}
          >
            <span>Cart</span>
            <span className="cart-badge">{totalCartCount}</span>
          </button>
        </div>
      </header>

      {/* 2. Floating Persistent Side Pill: MENU / CATEGORIES */}
      <div 
        className="floating-side-menu-btn"
        onClick={() => setIsCategoryDrawerOpen(true)}
        title="Quick Menu Categories & Orders"
      >
        <div className="floating-menu-inner">
          <span className="floating-menu-icon">📖</span>
          <div className="floating-menu-text">
            <span className="floating-menu-title">CATEGORIES</span>
            <span className="floating-menu-subtitle">{selectedCategory}</span>
          </div>
          <span className="floating-arrow-indicator">▲</span>
        </div>
      </div>

      {/* 3. Floating Side Pill: VIEW CART */}
      <div 
        className={`floating-side-cart ${totalCartCount > 0 ? 'visible' : ''}`}
        onClick={() => totalCartCount > 0 && setIsCartModalOpen(true)}
        title="Open Cart & Checkout"
      >
        <div className="floating-cart-inner">
          <span className="floating-cart-icon">🛍️</span>
          <div className="floating-cart-text">
            <span className="floating-cart-title">VIEW CART</span>
            <span className="floating-cart-items">{totalCartCount} {totalCartCount === 1 ? 'Item' : 'Items'} • ₹{totalCartPrice}</span>
          </div>
          <span className="floating-badge">{totalCartCount}</span>
        </div>
      </div>

      {/* 4. Side Category & Orders Drawer Modal */}
      {isCategoryDrawerOpen && (
        <div className="category-drawer-backdrop" onClick={() => setIsCategoryDrawerOpen(false)}>
          <div className="category-drawer-box" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="drawer-title-wrap">
                <span className="drawer-pre-title">QUICK NAVIGATION</span>
                <h3>CAFE MENU</h3>
              </div>
              <button className="close-btn" onClick={() => setIsCategoryDrawerOpen(false)}>✕</button>
            </div>

            {/* Quick Live Tracking button inside side menu */}
            <button
              className="drawer-track-order-btn"
              onClick={() => {
                setIsCategoryDrawerOpen(false);
                setIsTrackOrdersModalOpen(true);
              }}
            >
              <span className="drawer-track-icon">📦</span>
              <div className="drawer-track-info">
                <strong>Track Live Orders</strong>
                <span>{activeOrders.length} Active in Kitchen</span>
              </div>
              <span className="drawer-track-arrow">→</span>
            </button>

            <div className="drawer-category-list">
              {categories.map((cat) => {
                const count = getCategoryCount(cat.name);
                const isActive = selectedCategory === cat.name;

                return (
                  <button
                    key={cat.name}
                    className={`drawer-cat-btn ${isActive ? 'active' : ''}`}
                    onClick={() => handleCategorySelectFromSide(cat.name)}
                  >
                    <div className="drawer-btn-left">
                      <span className="drawer-cat-icon">{cat.icon}</span>
                      <span className="drawer-cat-name">{cat.name}</span>
                    </div>
                    <span className="drawer-cat-count">{count} items</span>
                  </button>
                );
              })}
            </div>

            <div className="drawer-footer-note">
              <span>☕ Handcrafted Fresh at Brew-Bro</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. Live Order Tracking Modal with Dripping and Nut Animations */}
      {isTrackOrdersModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsTrackOrdersModalOpen(false)}>
          <div className="modal-box track-orders-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div>
                <h2>LIVE ORDER STATUS &amp; TRACKING</h2>
                <div className="base-price-sub">Kitchen Live Queue &amp; Preparation Status</div>
              </div>
              <button className="close-btn" onClick={() => setIsTrackOrdersModalOpen(false)}>✕</button>
            </div>

            <div className="modal-body-scroll track-modal-scroll">
              {activeOrders.length === 0 ? (
                <div className="no-orders-view">
                  <span className="no-order-icon">☕</span>
                  <h3>No Active Orders Right Now</h3>
                  <p>Order your favorite artisanal beverages, wood-fired pizzas, or small-batch desserts to watch real-time kitchen tracking!</p>
                  <button
                    className="order-now-cta"
                    onClick={() => {
                      setIsTrackOrdersModalOpen(false);
                      handleCategorySelectFromSide('Hot Drinks');
                    }}
                  >
                    Browse Menu Now
                  </button>
                </div>
              ) : (
                activeOrders.map((ord) => (
                  <div key={ord.id} className="order-track-card">
                    {/* Header */}
                    <div className="track-card-top">
                      <div>
                        <span className="track-order-id">ORDER #{ord.id}</span>
                        <span className="track-order-mode">
                          {ord.orderType === 'Dine In'
                            ? '🍽️ DINE IN'
                            : ord.takeAwaySubOption === 'Pickup'
                              ? '📦 COUNTER PICKUP'
                              : '🛵 DOOR DELIVERY'}
                        </span>
                      </div>
                      <div className="track-order-time">{ord.createdAt}</div>
                    </div>

                    {/* Dynamic Animation Block */}
                    <div className="animation-stage-box">
                      {ord.orderType === 'Dine In' ? (
                        /* DINE IN: Coffee Dripping from Coffee Nut Animation */
                        <div className="dine-in-dripping-animation">
                          <div className="coffee-nut-vessel">
                            <div className="coffee-nut-shell">
                              <span className="nut-core-symbol">🌰</span>
                              <div className="roast-grain-line"></div>
                            </div>
                            <div className="dripper-cone">
                              <div className="drip-drop drip-drop-1"></div>
                              <div className="drip-drop drip-drop-2"></div>
                              <div className="drip-drop drip-drop-3"></div>
                            </div>
                          </div>

                          <div className="cup-collector">
                            <div className="liquid-fill"></div>
                            <div className="steam-cloud steam-1">~</div>
                            <div className="steam-cloud steam-2">~</div>
                            <span className="cup-handle"></span>
                          </div>

                          <div className="prep-status-banner">
                            <span className="prep-pulse-dot"></span>
                            <strong>BREWING &amp; PREPARING YOUR ORDER</strong>
                          </div>
                        </div>
                      ) : (
                        /* TAKE AWAY / DELIVERY: Food Emoji Packed Inside Coffee Nut Animation */
                        <div className="takeaway-packaging-animation">
                          <div className="coffee-nut-casing-container">
                            <div className="coffee-nut-half top-half">
                              <span className="casing-label">🌰 BREW-BRO NUT VAULT</span>
                            </div>
                            <div className="food-emoji-pack">
                              <span className="food-item-emoji food-item-1">🍕</span>
                              <span className="food-item-emoji food-item-2">🍟</span>
                              <span className="food-item-emoji food-item-3">🧋</span>
                              <span className="food-item-emoji food-item-4">🥐</span>
                            </div>
                            <div className="coffee-nut-half bottom-half">
                              <div className="nut-crease"></div>
                            </div>
                          </div>

                          <div className="prep-status-banner takeaway">
                            <span className="prep-pulse-dot"></span>
                            <strong>PACKING &amp; SEALING IN COFFEE NUT CRUST</strong>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Live Timer Countdown */}
                    <div className="prep-timer-box">
                      <div className="timer-info-row">
                        <span className="timer-label">ESTIMATED PREPARATION TIME:</span>
                        <strong className="timer-countdown">{formatTimer(ord.secondsRemaining)}</strong>
                      </div>
                      <div className="timer-progress-track">
                        <div
                          className="timer-progress-fill"
                          style={{
                            width: `${Math.max(5, 100 - (ord.secondsRemaining / ord.totalSeconds) * 100)}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Dine In Dynamic Seating Allocation */}
                    {ord.orderType === 'Dine In' && (
                      <div className={`seat-allocation-card ${ord.seatAllocated ? 'allocated' : 'pending'}`}>
                        <span className="seat-card-icon">{ord.seatAllocated ? '✨' : '⏳'}</span>
                        <div className="seat-card-details">
                          <label>TABLE / SEAT ALLOCATION ({ord.tableSeats} GUEST{ord.tableSeats > 1 ? 'S' : ''}):</label>
                          <strong>{ord.allocatedSeat}</strong>
                        </div>
                      </div>
                    )}

                    {/* Delivery / Pickup Address Note */}
                    {ord.orderType === 'Take Away' && ord.takeAwaySubOption === 'Delivery' && (
                      <div className="delivery-destination-note">
                        <span>📍 Delivery Destination:</span>
                        <strong>{ord.address}</strong>
                      </div>
                    )}

                    {/* Ordered Items List */}
                    <div className="tracked-items-summary">
                      <label>ITEMS IN PREPARATION:</label>
                      <div className="tracked-item-chips">
                        {ord.items.map((item, i) => (
                          <span key={i} className="tracked-chip">
                            {item.title} × {item.qty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. Hero Section */}
      <section id="home" className="reference-hero">
        <div className="hero-left-pane">
          <div className="hero-badge">CAFFEINE IN SOPHISTICATION</div>
          <h1 className="hero-main-title">
            BREW-BRO
          </h1>
          <p className="hero-sub-text">
            &ldquo;COME BRO, LET&apos;S HAVE A BREW!&rdquo;
          </p>
          <a href="#menu-catalog" className="order-now-cta">
            Order Now
          </a>
        </div>
      </section>

      {/* 7. About Brew-Bro Section */}
      <section id="about" className="about-section">
        <div className="section-header">
          <div className="section-pre-title">THE ART OF ROASTING</div>
          <h2 className="section-title">ABOUT BREW-BRO</h2>
          <div className="divider-line"></div>
        </div>

        <div className="about-grid-container">
          <div className="about-card">
            <div className="about-icon">☕</div>
            <h3>Micro-Batch Roasting</h3>
            <p>We source single-origin specialty Arabica beans directly from sustainable estates in Chikmagalur and the Nilgiris, roasted fresh daily to extract peak flavor notes.</p>
          </div>
          <div className="about-card">
            <div className="about-icon">🔥</div>
            <h3>Artisan Wood-Fired Oven</h3>
            <p>Our pizzas are hand-stretched with 48-hour fermented sourdough bases, baked over fragrant oak wood fire at 450&deg;C for an authentic blistered Neapolitan crust.</p>
          </div>
          <div className="about-card">
            <div className="about-icon">🍨</div>
            <h3>Churned Small-Batch Creams</h3>
            <p>Every scoop of our gourmet ice creams and viennoiserie pastries are made from scratch with pure butter, dense farm milk, and zero artificial preservatives.</p>
          </div>
        </div>
      </section>

      {/* 8. Founder & Visionary Section */}
      <section id="founder" className="founder-section">
        <div className="founder-container">
          <div className="founder-image-wrapper">
            <div className="founder-glow-ring"></div>
            <img
              src={FOUNDER_IMAGE_URL}
              alt="Sneka Muruganantham - Founder & Visionary"
              className="founder-portrait"
            />
            <div className="founder-badge-floating">
              <span>FOUNDER &amp; VISIONARY</span>
            </div>
          </div>

          <div className="founder-info-content">
            <div className="founder-subtitle">LEADERSHIP &amp; CULINARY PASSION</div>
            <h2 className="founder-name">Sneka Muruganantham</h2>
            <div className="founder-role">Founder &amp; Chief Entrepreneur &bull; Brew-Bro</div>
            <p className="founder-bio">
              &ldquo;At Brew-Bro, every cup tells a story of craftsmanship, roasted precision, and deep community bonding. 
              We envisioned a contemporary cafe experience where cutting-edge flavor profiles meet unforgettable, cozy hospitality. 
              Come over, relax, and celebrate the true essence of artisan coffee with us.&rdquo;
            </p>
            <div className="signature-tag">&mdash; SNEKA MURUGANANTHAM</div>
          </div>
        </div>
      </section>

      {/* 9. Branches Section */}
      <section id="branches" className="branches-section">
        <div className="section-header">
          <div className="section-pre-title">WHERE TO FIND US</div>
          <h2 className="section-title">OUR ARTISANAL BRANCHES</h2>
          <div className="divider-line"></div>
        </div>

        <div className="branches-grid">
          {branches.map((b) => (
            <div key={b.city} className="branch-card">
              <div className="branch-tag">{b.tag}</div>
              <h3 className="branch-city">{b.city}</h3>
              <p className="branch-address">📍 {b.address}</p>
              <div className="branch-hours">🕒 {b.hours}</div>
              <a href="#menu-catalog" className="branch-btn" onClick={() => handleCategorySelectFromSide('Hot Drinks')}>
                Explore Menu &rarr;
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Products Menu Section */}
      <section id="menu-catalog" className="menu-section">
        <div className="section-header">
          <div className="section-pre-title">HANDCRAFTED SPECIALITIES</div>
          <h2 className="section-title">OUR PRODUCTS ({menuItems.length}+ ITEMS)</h2>
          <div className="divider-line"></div>
        </div>

        {/* Static Category Tabs on Products Section */}
        <div className="category-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`cat-pill ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <span className="cat-pill-icon">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="search-bar-wrap">
          <input
            type="text"
            placeholder="Search items in this category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Menu Cards Grid */}
        <div className="menu-grid">
          {filteredItems.map((item) => {
            const isAdded = justAdded[item.id];
            const canCustomize = isBeverage(item.category) || isPizza(item.category);

            return (
              <div key={item.id} className="menu-card">
                <div className="card-media">
                  <img src={item.imageUrl} alt={item.title} loading="lazy" />
                  <span className="card-badge">{item.category}</span>
                </div>

                <div className="card-details">
                  <div className="card-header-row">
                    <h3>{item.title}</h3>
                    <span className="rating-pill">&#9733; {item.rating}</span>
                  </div>

                  <p className="card-text">{item.description}</p>

                  <div className="card-action-row">
                    <div className="card-price-tag">&#8377;{item.price}</div>
                    <div className="card-button-group">
                      {canCustomize && (
                        <button
                          className="customize-btn"
                          onClick={() => openCustomizeModal(item)}
                        >
                          CUSTOMIZE
                        </button>
                      )}
                      <button
                        className={`order-button ${isAdded ? 'added' : ''}`}
                        onClick={() => handleQuickAdd(item)}
                      >
                        {isAdded ? '\u2713 ADDED' : 'ADD TO CART'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 11. Testimonials Section */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-header">
          <div className="section-pre-title">COMMUNITY LOVE</div>
          <h2 className="section-title">WHAT GUESTS SAY</h2>
          <div className="divider-line"></div>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="testimonial-stars">{'★'.repeat(t.rating)}</div>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Contact Section */}
      <section id="contact" className="contact-section">
        <div className="section-header">
          <div className="section-pre-title">GET IN TOUCH</div>
          <h2 className="section-title">RESERVATIONS &amp; INQUIRIES</h2>
          <div className="divider-line"></div>
        </div>

        <div className="contact-container">
          <div className="contact-info-pane">
            <h3>Visit The Lounge</h3>
            <p>Planning a private tasting event, table reservation, or catering partnership? Reach out directly to our central concierge.</p>
            <div className="contact-detail-row">
              <span>📧 Concierge:</span>
              <strong>reservations@brewbro.in</strong>
            </div>
            <div className="contact-detail-row">
              <span>📞 Hotline:</span>
              <strong>+91 (044) 4800-BREW</strong>
            </div>
            <div className="contact-detail-row">
              <span>📍 Headquarters:</span>
              <strong>Brew-Bro Flagship Roastery, Guindy, Chennai</strong>
            </div>
          </div>

          <form className="contact-form-pane" onSubmit={handleContactSubmit}>
            {contactSubmitted ? (
              <div className="contact-success-msg">
                &#10003; Thank you! Our hospitality concierge will get in touch shortly.
              </div>
            ) : (
              <>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={contactData.name}
                  onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                  className="contact-input"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={contactData.email}
                  onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  className="contact-input"
                />
                <textarea
                  required
                  rows="4"
                  placeholder="Message or Reservation Inquiry Details..."
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  className="contact-input"
                ></textarea>
                <button type="submit" className="contact-submit-btn">
                  SEND INQUIRY &rarr;
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      {/* 13. Customization Modal */}
      {customizingItem && (
        <div className="modal-backdrop" onClick={() => setCustomizingItem(null)}>
          <div className="modal-box customize-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <div>
                <h2>CUSTOMIZE {customizingItem.title.toUpperCase()}</h2>
                <div className="base-price-sub">Base Price: &#8377;{customizingItem.price}</div>
              </div>
              <button className="close-btn" onClick={() => setCustomizingItem(null)}>&#10005;</button>
            </div>

            <div className="modal-body-scroll">
              {isPizza(customizingItem.category) ? (
                <>
                  <div className="custom-block">
                    <label>🔥 OVEN / BAKING METHOD</label>
                    <div className="options-grid">
                      {pizzaBakingOptions.map((b) => (
                        <button
                          type="button"
                          key={b.name}
                          className={`chip ${pizzaCustom.bakingMethod.name === b.name ? 'active' : ''}`}
                          onClick={() => setPizzaCustom({ ...pizzaCustom, bakingMethod: b })}
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>🍕 CRUST TYPE</label>
                    <div className="options-grid">
                      {pizzaCrustOptions.map((c) => (
                        <button
                          type="button"
                          key={c.name}
                          className={`chip ${pizzaCustom.crust.name === c.name ? 'active' : ''}`}
                          onClick={() => setPizzaCustom({ ...pizzaCustom, crust: c })}
                        >
                          {c.name} {c.price > 0 ? `(+₹${c.price})` : '(Free)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>🧀 CHEESE BLEND</label>
                    <div className="options-grid">
                      {pizzaCheeseOptions.map((ch) => (
                        <button
                          type="button"
                          key={ch.name}
                          className={`chip ${pizzaCustom.cheese.name === ch.name ? 'active' : ''}`}
                          onClick={() => setPizzaCustom({ ...pizzaCustom, cheese: ch })}
                        >
                          {ch.name} {ch.price > 0 ? `(+₹${ch.price})` : '(Free)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>🌿 GOURMET EXTRA TOPPINGS</label>
                    <div className="options-grid">
                      {pizzaToppingOptions.map((topping) => {
                        const isSelected = pizzaCustom.extraToppings.some((t) => t.name === topping.name);
                        return (
                          <button
                            type="button"
                            key={topping.name}
                            className={`chip ${isSelected ? 'active' : ''}`}
                            onClick={() => togglePizzaTopping(topping)}
                          >
                            {topping.name} (+&#8377;{topping.price})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="custom-block">
                    <label>MILK TYPE</label>
                    <div className="options-grid">
                      {milkOptions.map((m) => (
                        <button
                          type="button"
                          key={m.name}
                          className={`chip ${drinkCustom.milk.name === m.name ? 'active' : ''}`}
                          onClick={() => setDrinkCustom({ ...drinkCustom, milk: m })}
                        >
                          {m.name} {m.price > 0 ? `(+₹${m.price})` : '(Free)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>SUGAR TYPE / LEVEL</label>
                    <div className="options-grid">
                      {sugarOptions.map((s) => (
                        <button
                          type="button"
                          key={s.name}
                          className={`chip ${drinkCustom.sugar.name === s.name ? 'active' : ''}`}
                          onClick={() => setDrinkCustom({ ...drinkCustom, sugar: s })}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>CREAM</label>
                    <div className="options-grid">
                      {creamOptions.map((c) => (
                        <button
                          type="button"
                          key={c.name}
                          className={`chip ${drinkCustom.cream.name === c.name ? 'active' : ''}`}
                          onClick={() => setDrinkCustom({ ...drinkCustom, cream: c })}
                        >
                          {c.name} {c.price > 0 ? `(+₹${c.price})` : '(Free)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>DRIZZLE</label>
                    <div className="options-grid">
                      {drizzleOptions.map((d) => (
                        <button
                          type="button"
                          key={d.name}
                          className={`chip ${drinkCustom.drizzle.name === d.name ? 'active' : ''}`}
                          onClick={() => setDrinkCustom({ ...drinkCustom, drizzle: d })}
                        >
                          {d.name} {d.price > 0 ? `(+₹${d.price})` : '(Free)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>PREPARATION STYLE</label>
                    <div className="options-grid">
                      {['Poured', 'Stirred', 'Blended', 'Shaken'].map((style) => (
                        <button
                          type="button"
                          key={style}
                          className={`chip ${drinkCustom.prepStyle === style ? 'active' : ''}`}
                          onClick={() => setDrinkCustom({ ...drinkCustom, prepStyle: style })}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="custom-block">
                    <label>EXTRA ADD-ONS</label>
                    <div className="options-grid">
                      {addonOptions.map((addon) => {
                        const isSelected = drinkCustom.addons.some((a) => a.name === addon.name);
                        return (
                          <button
                            type="button"
                            key={addon.name}
                            className={`chip ${isSelected ? 'active' : ''}`}
                            onClick={() => toggleDrinkAddon(addon)}
                          >
                            {addon.name} {addon.price > 0 ? `(+₹${addon.price})` : '(Free)'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div className="price-breakdown-box">
                <div className="breakdown-row">
                  <span>Base Price:</span>
                  <span>&#8377;{customizingItem.price}</span>
                </div>
                <div className="breakdown-row">
                  <span>Customization Extras:</span>
                  <span>+&#8377;{calculateCustomizationExtra()}</span>
                </div>
                <div className="breakdown-total-row">
                  <span>Final Price:</span>
                  <span>&#8377;{customizingItem.price + calculateCustomizationExtra()}</span>
                </div>
              </div>
            </div>

            <div className="modal-sticky-footer">
              <button
                className="confirm-btn"
                onClick={handleSaveCustomizationAndAdd}
              >
                {editingCartKey ? 'UPDATE CUSTOMIZATION' : 'ADD TO CART WITH CUSTOMIZATION'} (&#8377;{customizingItem.price + calculateCustomizationExtra()})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 14. Checkout Modal */}
      {isCartModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsCartModalOpen(false)}>
          <div className="modal-box checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-top">
              <h2>CHECKOUT • BREW-BRO</h2>
              <button className="close-btn" onClick={() => setIsCartModalOpen(false)}>&#10005;</button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="checkout-form-container">
              <div className="checkout-scroll-area">
                {/* Cart Items Summary */}
                <div className="cart-summary-box">
                  {cart.map((item) => (
                    <div key={item.key} className="cart-item-row">
                      <div className="cart-item-info">
                        <strong>{item.title}</strong>
                        {item.customization ? (
                          <div className="sub-notes">
                            {isPizza(item.category) ? (
                              <>
                                {item.customization.bakingMethod.name} &bull; {item.customization.crust.name} &bull; {item.customization.cheese.name}
                                {item.customization.extraToppings.length > 0 && ` • ${item.customization.extraToppings.map(t => t.name).join(', ')}`}
                              </>
                            ) : (
                              <>
                                {item.customization.milk.name} &bull; {item.customization.sugar.name} &bull; {item.customization.cream.name} &bull; {item.customization.drizzle.name} &bull; {item.customization.prepStyle}
                                {item.customization.addons.length > 0 && ` • ${item.customization.addons.map(a => a.name).join(', ')}`}
                              </>
                            )}
                          </div>
                        ) : null}
                        <div className="single-val">&#8377;{item.finalPrice} each</div>
                        {item.customization && (
                          <button
                            type="button"
                            className="edit-custom-btn"
                            onClick={() => {
                              setIsCartModalOpen(false);
                              openCustomizeModal(item, item.key);
                            }}
                          >
                            &#9998; Edit Customization
                          </button>
                        )}
                      </div>

                      <div className="counter-tools">
                        <button type="button" onClick={() => updateCartQty(item.key, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => updateCartQty(item.key, 1)}>+</button>
                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => removeCartItem(item.key)}
                        >
                          &#128465;
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="cart-total-row">
                    <span>TOTAL PAYABLE:</span>
                    <span>&#8377;{totalCartPrice}</span>
                  </div>
                </div>

                {/* Primary Order Mode: Dine In vs Take Away */}
                <div className="switch-row">
                  <button
                    type="button"
                    className={`switch-btn ${orderType === 'Dine In' ? 'active' : ''}`}
                    onClick={() => handleOrderTypeSwitch('Dine In')}
                  >
                    🍽️ DINE IN
                  </button>
                  <button
                    type="button"
                    className={`switch-btn ${orderType === 'Take Away' ? 'active' : ''}`}
                    onClick={() => handleOrderTypeSwitch('Take Away')}
                  >
                    🛍️ TAKE AWAY
                  </button>
                </div>

                {/* Take Away Sub-selection: Pickup vs Delivery */}
                {orderType === 'Take Away' && (
                  <div className="takeaway-sub-switch-box">
                    <label className="sub-switch-label">TAKE AWAY PREFERENCE:</label>
                    <div className="sub-switch-row">
                      <button
                        type="button"
                        className={`sub-switch-btn ${takeAwaySubOption === 'Pickup' ? 'active' : ''}`}
                        onClick={() => handleTakeAwaySubSwitch('Pickup')}
                      >
                        📦 Counter Pick Up
                      </button>
                      <button
                        type="button"
                        className={`sub-switch-btn ${takeAwaySubOption === 'Delivery' ? 'active' : ''}`}
                        onClick={() => handleTakeAwaySubSwitch('Delivery')}
                      >
                        🛵 Door Delivery
                      </button>
                    </div>
                  </div>
                )}

                {/* Customer Information */}
                <div className="input-group-row">
                  <input
                    type="text"
                    required
                    placeholder="Guest Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="modal-input"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="modal-input"
                  />
                </div>

                {/* Dine In Seating Count */}
                {orderType === 'Dine In' && (
                  <div className="dine-in-seats">
                    <label>TABLE SEATING: ({tableSeats} {tableSeats === 1 ? 'PERSON' : 'PERSONS'})</label>
                    <div className="seat-stepper">
                      <button
                        type="button"
                        onClick={() => setTableSeats((prev) => Math.max(1, prev - 1))}
                      >
                        -
                      </button>
                      <span>{tableSeats}</span>
                      <button
                        type="button"
                        onClick={() => setTableSeats((prev) => Math.min(20, prev + 1))}
                      >
                        +1
                      </button>
                    </div>
                  </div>
                )}

                {/* Delivery Address */}
                {orderType === 'Take Away' && takeAwaySubOption === 'Delivery' && (
                  <div className="take-away-address">
                    <label>DOOR DELIVERY ADDRESS</label>
                    <textarea
                      required
                      placeholder="Door No, Street Name, Landmark, Area..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="modal-input textarea"
                      rows="2"
                    ></textarea>
                  </div>
                )}

                {/* Pick Up Information Badge */}
                {orderType === 'Take Away' && takeAwaySubOption === 'Pickup' && (
                  <div className="pickup-info-badge">
                    <span>🏪 Pick up directly from your nearest Brew-Bro Counter when notified.</span>
                  </div>
                )}

                {/* Dynamic Payment Options */}
                <div className="payment-options-block">
                  <label>
                    {orderType === 'Dine In'
                      ? 'PAYMENT MODE (DINE IN)'
                      : takeAwaySubOption === 'Pickup'
                        ? 'PAYMENT MODE (COUNTER PICK UP)'
                        : 'PAYMENT MODE (DOOR DELIVERY)'}
                  </label>
                  <div className="pay-methods">
                    {activePaymentOptions.map((p) => (
                      <button
                        type="button"
                        key={p}
                        className={`pay-pill ${paymentMethod === p ? 'active' : ''}`}
                        onClick={() => setPaymentMethod(p)}
                      >
                        <span className="pay-radio">{paymentMethod === p ? '●' : '○'}</span>
                        <span>{p}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky Action Footer */}
              <div className="modal-sticky-footer">
                <button type="submit" className="confirm-btn">
                  CONFIRM {orderType === 'Dine In' ? 'DINE IN' : takeAwaySubOption === 'Pickup' ? 'PICK UP' : 'DELIVERY'} ORDER (&#8377;{totalCartPrice})
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 15. Footer */}
      <footer className="footer-wrap">
        <div className="brand-logo-text">
          Brew-Bro<span className="dot-accent">.</span>
        </div>
        <p className="footer-tag">THE REFINED ARTISANAL CAFE &amp; BISTRO</p>
        <p className="copyright-note">&copy; 2026 Brew-Bro. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;