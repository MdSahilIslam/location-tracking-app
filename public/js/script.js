const socket = io();

if(navigator.geolocation) {
    navigator.geolocation.watchPosition((position) => {
        const {latitude,longitude} = position.coords;
        socket.emit("send-location",{latitude,longitude})
    },
    (err) => {
        console.log(err)
    },
    {
        enableHighAccuracy:true,
        timeout : 5000,
        maximumAge : 0 
    }
)
}

const map = L.map("map").setView([0,0], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution : "Sahil"
    }
).addTo(map);

const markers = {}
socket.on("curr-location",(curr_location) => {
    const {id, latitude, longitude} = curr_location;
    map.setView([latitude,longitude])
    if (markers[id]) {
        markers[id].setLatLng([latitude,longitude]);
    } else {
        markers[id] = L.marker([latitude,longitude]).addTo(map);
        console.log(markers)
    }
});

socket.on("user-disconnected",(id) => {
    console.log("marker is deleteing ---")
    
    if (markers[id]) {
        map.removeLayer(markers[id]);
        delete markers[id]
    }
})