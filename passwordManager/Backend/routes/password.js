import express from 'express';
const router = express.Router();
import Password from '../models/password.js';

router.post('/add', async (req, res) =>{
    const data = await Password.create(req.body);
    res.json(data);
})

router.get('/all', async (req, res) =>{
    const data = await Password.find()
    res.json(data);
})

router.put('/edit/:id', async (req, res) =>{
    const data = await Password.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json(data);
});

router.delete('/delete/:id', async (req, res) =>{
    await Password.findByIdAndDelete(req.params.id);
    res.json({message: 'Password entry deleted successfully'});
})

export default router;