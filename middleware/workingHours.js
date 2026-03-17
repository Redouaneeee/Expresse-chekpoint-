
const workingHours = (req, res, next) => {
    const date = new Date();
    const day = date.getDay();
    const hour = date.getHours();
      
    if (day >= 1 && day <= 5 && hour >= 9 && hour < 13) {
        console.log('Within working hours');
        next(); 
    } else {
        res.render('closed', { title: 'Closed' });
    }
};

module.exports = workingHours;