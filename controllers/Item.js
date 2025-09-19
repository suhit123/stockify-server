const itemModel = require('../models/item');

const createItem = async (req, res) => {
    try {
        const token = req?.headers?.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }   
        const {name,price,stockInHand,stockSellable} = req.body;
        const newItem = new itemModel({name,price,stockInHand,stockSellable});
        await newItem.save();
        return res.status(200).json({success:true,message:"Item created successfully",item:newItem});
    } catch (error) {
        console.error("❌ Error creating item:", error);
        return res.status(500).json({success:false,message:"Internal Server Error"});
    }
};

const addBulkItems = async (req, res) => {
    try {
        const token = req?.headers?.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const items = req.body.items;
        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ success: false, message: "Invalid items array" });
        }
        const newItems = await itemModel.insertMany(items);
        return res.status(200).json({ success: true, message: "Items added successfully", items: newItems });
    }
    catch (error) {
        console.error("❌ Error adding bulk items:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};


const getItems = async (req, res) => {
    try {
        const token = req?.headers?.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        // Extract page and limit from query (default: page=1, limit=10)
        let { page = 1, limit = 10 } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);

        // Count total items
        const totalItems = await itemModel.countDocuments();

        // Fetch items for this page
        const items = await itemModel
            .find()
            .skip((page - 1) * limit)
            .limit(limit);

        const totalPages = Math.ceil(totalItems / limit);

        return res.status(200).json({
            success: true,
            items,
            totalItems,
            totalPages,
            currentPage: page,
        });
    } catch (error) {
        console.error("❌ Error fetching items:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const getPagesCount = async (req, res) => {
    try {
        const token = req?.headers?.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }

        let { limit = 10 } = req.query;
        limit = parseInt(limit);

        if (limit <= 0) {
            return res.status(400).json({ success: false, message: "Limit must be greater than 0" });
        }

        // Count total items
        const totalItems = await itemModel.countDocuments();

        // Calculate total pages
        const totalPages = Math.ceil(totalItems / limit);

        return res.status(200).json({
            success: true,
            totalItems,
            totalPages,
            limit
        });
    } catch (error) {
        console.error("❌ Error calculating pages:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};


const deleteItem = async (req, res) => {
    try {
        const token = req?.headers?.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const { id } = req.params;
        const deletedItem = await itemModel.findByIdAndDelete(id);
        if (!deletedItem) {
            return res.status(404).json({ success: false, message: "Item not found" });
        }
        return res.status(200).json({ success: true, message: "Item deleted successfully" });
    } catch (error) {
        console.error("❌ Error deleting item:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const editItem = async (req, res) => {
    try {
        const token = req?.headers?.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const { id } = req.params;
        const { name, price, stockInHand, stockSellable } = req.body;
        const updatedItem = await itemModel.findByIdAndUpdate(
            id,
            { name, price, stockInHand, stockSellable, updatedAt: Date.now() },
            { new: true }
        );
        if (!updatedItem) {
            return res.status(404).json({ success: false, message: "Item not found" });
        }
        return res.status(200).json({ success: true, message: "Item updated successfully", item: updatedItem });
    } catch (error) {
        console.error("❌ Error updating item:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }   
};

module.exports = { createItem, getItems, deleteItem , editItem, getPagesCount, addBulkItems };