/*
 * GET home page.
 */

exports.index = function (req, res) {
    res.render('index', {
        title: 'Rug Visualizer SaaS',
        subtitle: 'Help rug retailers and design studios embed room-scale rug previews directly on their websites.',
        presetRooms: [
            { id: 'living', name: 'Modern Living Room', className: 'living-room' },
            { id: 'bedroom', name: 'Cozy Bedroom', className: 'bedroom' },
            { id: 'office', name: 'Studio Office', className: 'office' }
        ],
        rugs: [
            { id: 'ivory', name: 'Ivory Minimal', color: '#d7cdc1' },
            { id: 'clay', name: 'Clay Pattern', color: '#b97a56' },
            { id: 'charcoal', name: 'Charcoal Border', color: '#43454e' }
        ]
    });
};
