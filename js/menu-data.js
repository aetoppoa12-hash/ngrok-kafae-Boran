let menuData = {};
async function loadMenuData() {
  try {
    const response = await fetch('data/menu.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    menuData = await response.json();
    console.log('Menu data loaded successfully');
    return menuData;
  } catch (error) {
    console.error('Error loading menu data:', error);
    // Fallback to empty data structure
    menuData = {
      coffee: [],
      milkandchocolate: [],
      Juiceandsoda: [],
    };
    return menuData;
  }
}
function getAllMenuItems() {
  return [
    ...menuData.coffee,
    ...menuData.milkandchocolate,
    ...menuData.Juiceandsoda,
  ];
}

// Get menu items by category
function getMenuByCategory(category) {
  if (category === 'all') {
    return getAllMenuItems();
  }
  return menuData[category] || [];
}

// Get single menu item by id
function getMenuItemById(id) {
  const allItems = getAllMenuItems();
  return allItems.find(item => item.id === parseInt(id));
}

// Get price with size adjustment
function getPriceWithSize(basePrice, size) {
  const sizeMultipliers = {
    'เล็ก': 1,
    'ถุง': 1.2,

  };
  return Math.round(basePrice * (sizeMultipliers[size] || 1));
}