import { Router } from 'express'
import projects from './projects.data.js'

const router = Router();


router.get('/', (req, res) => {
    res.render('home', { projects });
});

router.post('/terminal', (req, res) => {
    
})

export default router;