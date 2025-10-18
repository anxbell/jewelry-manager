import express from "express";
import {
  getAllJewelry,
  getJewelryById,
  createJewelry,
  updateJewelry,
  deleteJewelry,
  getCountInStock
} from "../controllers/jewelryController";

const router = express.Router();

/**
 * @swagger
 * /api/jewelry:
 *   get:
 *     summary: Get all jewelry pieces
 *     description: Returns a list of all jewelry items in the collection.
 *     tags:
 *       - Jewelry
 *     responses:
 *       200:
 *         description: List of jewelry items
 */
router.get("/", getAllJewelry);

/**
 * @swagger
 * /api/jewelry/stock/count:
 *   get:
 *     summary: Get count of jewelry in stock
 *     description: Returns the total number of jewelry items that are in stock.
 *     tags:
 *       - Jewelry
 *     responses:
 *       200:
 *         description: Count of in-stock jewelry
 */
router.get("/stock/count", getCountInStock);

/**
 * @swagger
 * /api/jewelry/{id}:
 *   get:
 *     summary: Get a jewelry piece by ID
 *     description: Returns a single jewelry item matching the specified ID.
 *     tags:
 *       - Jewelry
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The jewelry ID
 *     responses:
 *       200:
 *         description: Jewelry item found
 *       404:
 *         description: Jewelry not found
 */
router.get("/:id", getJewelryById);
/**
 * @swagger
 * /api/jewelry:
 *   post:
 *     summary: Create a new jewelry piece
 *     description: Adds a new jewelry item to the collection.
 *     tags:
 *       - Jewelry
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - material
 *               - price
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               material:
 *                 type: string
 *               price:
 *                 type: number
 *               inStock:
 *                 type: boolean
 *           example:
 *             name: "Stone Pendant"
 *             description: "This is my description"
 *             material: "Silver"
 *             price: 85
 *             inStock: true
 *     responses:
 *       201:
 *         description: Jewelry item created successfully
 *       400:
 *         description: Missing required fields
 */
router.post("/", createJewelry);

/**
 * @swagger
 * /api/jewelry/{id}:
 *   put:
 *     summary: Update a jewelry piece
 *     description: Modifies an existing jewelry item by ID.
 *     tags:
 *       - Jewelry
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The jewelry ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               material:
 *                 type: string
 *               price:
 *                 type: number
 *               inStock:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Jewelry item updated successfully
 *       404:
 *         description: Jewelry not found
 */
router.put("/:id", updateJewelry);

/**
 * @swagger
 * /api/jewelry/{id}:
 *   delete:
 *     summary: Delete a jewelry piece
 *     description: Removes a jewelry item from the collection by ID.
 *     tags:
 *       - Jewelry
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The jewelry ID
 *     responses:
 *       200:
 *         description: Jewelry deleted successfully
 *       404:
 *         description: Jewelry not found
 */
router.delete("/:id", deleteJewelry);

export default router;
