import {Router} from 'express';
import {createBook, deleteBook, getBook, getBooks, updateBook} from "../controllers/book.controllers";
import {validateBody, validateParams} from "../middlewares/validate";
import {BookCreateSchema, BookIdParamsSchema, BookUpdateSchema} from "../dto/book.schema";

export const booksRouter = Router();

booksRouter.post("/", validateBody(BookCreateSchema), createBook);
booksRouter.get("/", getBooks);
booksRouter.get("/:id", validateParams(BookIdParamsSchema), getBook);
booksRouter.put("/:id", validateParams(BookIdParamsSchema), validateBody(BookUpdateSchema), updateBook);
booksRouter.delete("/:id", validateParams(BookIdParamsSchema), deleteBook);