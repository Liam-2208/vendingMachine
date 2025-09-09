const products = {
    'water': 1,
    'Full fat coke': 1.25,
    'diet coke': 1.10,
    'Walkers Crisps': 1.30,
    'Sensations Crisps': 1.40,
    'Monster Energy': 1.85,
    'Red Bull': 2.15,
};

function vendingMachine(item, money) {
    if (!products[item]) {
        return 'Item not available.';
    }

    const price = products[item];
    if (money < price) {
        return `Insufficient funds, this ${item} costs £${price.toFixed(2)}.`;
    }

    const change = (money - price).toFixed(2);
    return `Dispensing ${item}... Your change is £${change}.`;
}
