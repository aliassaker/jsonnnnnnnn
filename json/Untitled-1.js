const { trips } - require('../models/trip');

//retrieve all trips
const retrieveAllTrips = (req, res) => {
    cont allTrips = trips;
    res.status(200).json({
        staus: 'success' ,
        message: 'trip retrieved succesfully',
        result: alltrips.length,
        data: alltrips,
    )};
};    
    
// create new trip
const createTrip = (req, res) => {
    const {
        destName,
        loc,
        continent,
        lang,
        

    }
}