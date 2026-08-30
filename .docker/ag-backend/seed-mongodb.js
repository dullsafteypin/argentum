print("Seeding the collection 'portfolio' in the 'foodlist' db");

db.portfolio.insert([
    {
	item_name: "1878-1904 Morgan Silver Dollar",
    	metal: "silver",
    	item_type: "coin",
    	weight_toz: 0.7734,
	quantity: 7,
    	purchase_price: 60.90,
	purchase_date: "2026-08-20",
	item_id: "0001"
    },
    {
	item_name: "1878-1904 Morgan Silver Dollar",
        metal: "silver",
        item_type: "coin",
        weight_toz: 0.7734,
        quantity: 3,
        purchase_price: 52.65,
        purchase_date: "2026-08-16",
        item_id: "0002"
    },
    {
	item_name: "$5 Gold American Eagle",
        metal: "gold",
        item_type: "coin",
        weight_toz: 0.1,
        quantity: 1,
	mint: "US Mint",
        purchase_price: 141,
        purchase_date: "2014-08-13",
        item_id: "0003"
    },
    {
        item_name: "American Flag Silver Bar",
        metal: "silver",
        item_type: "bar",
        weight_toz: 1,
        quantity: 5,
	mint: "Highland Mint",
        purchase_price: 72.09,
        purchase_date: "2026-08-21",
        item_id: "0004"
    },
]);

print("Completed seeding MongoDB!");
