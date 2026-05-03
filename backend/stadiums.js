// stadiums.js

// Helper to generate circular adjacency list (gates arranged around the oval perimeter)
function generateCircularAdjacency(numGates) {
    const adjacency = {};
    for (let i = 1; i <= numGates; i++) {
        const next = i === numGates ? 1 : i + 1;
        const prev = i === 1 ? numGates : i - 1;
        adjacency[i] = [prev, next];
    }
    return adjacency;
}

// Helper to create a stadium entry
function makeStadium(id, name, city, numGates) {
    return {
        id,
        name,
        city,
        gates: Array.from({ length: numGates }, (_, i) => ({
            id: i + 1,
            name: `Gate ${i + 1}`,
            busyness: Math.floor(Math.random() * 5) + 1 // initial busyness 1-5
        })),
        adjacency: generateCircularAdjacency(numGates)
    };
}

/*
 * All major cricket stadiums in India.
 * Gate counts updated from publicly available information and stadium guides.
 *
 * Capacity & Gate reference:
 *   Narendra Modi   - 132,000  → 4 main entry points
 *   Eden Gardens    - 68,000   → 17 gates
 *   Arun Jaitley    - 41,000   → 18 gates
 *   Ekana (Lucknow) - 50,000   → 25 entry points
 *   Rajiv Gandhi    - 39,000   → 12 gates
 *   Wankhede        - 33,000   → 7 gates
 *   Chinnaswamy     - 33,800   → 21 gates
 *   Chepauk         - 38,000   → 15 gates
 *   Raipur          - 65,000   → 14 gates
 *   JSCA Ranchi     - 50,000   → 12 gates
 */

const stadiumsData = {
    // ─── Tier 1 – Iconic / Largest ──────────────────────────────────────────
    'narendra_modi': makeStadium(
        'narendra_modi',
        'Narendra Modi Stadium',
        'Ahmedabad',
        21
    ),
    'eden_gardens': makeStadium(
        'eden_gardens',
        'Eden Gardens',
        'Kolkata',
        17
    ),

    // ─── Tier 2 – Major International Venues ────────────────────────────────
    'ekana': makeStadium(
        'ekana',
        'Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium',
        'Lucknow',
        25
    ),
    'raipur': makeStadium(
        'raipur',
        'Shaheed Veer Narayan Singh International Stadium',
        'Naya Raipur',
        14
    ),
    'greenfield': makeStadium(
        'greenfield',
        'Greenfield International Stadium',
        'Thiruvananthapuram',
        12
    ),
    'jsca_ranchi': makeStadium(
        'jsca_ranchi',
        'JSCA International Stadium Complex',
        'Ranchi',
        12
    ),
    'barsapara': makeStadium(
        'barsapara',
        'Barsapara Cricket Stadium',
        'Guwahati',
        10
    ),
    'mca_pune': makeStadium(
        'mca_pune',
        'MCA International Stadium',
        'Pune',
        10
    ),
    'arun_jaitley': makeStadium(
        'arun_jaitley',
        'Arun Jaitley Stadium',
        'Delhi',
        18
    ),
    'rajiv_gandhi_hyd': makeStadium(
        'rajiv_gandhi_hyd',
        'Rajiv Gandhi International Cricket Stadium',
        'Hyderabad',
        12
    ),
    'chepauk': makeStadium(
        'chepauk',
        'M. A. Chidambaram Stadium (Chepauk)',
        'Chennai',
        15
    ),
    'wankhede': makeStadium(
        'wankhede',
        'Wankhede Stadium',
        'Mumbai',
        7
    ),
    'chinnaswamy': makeStadium(
        'chinnaswamy',
        'M. Chinnaswamy Stadium',
        'Bengaluru',
        21
    ),
    'vca_nagpur': makeStadium(
        'vca_nagpur',
        'Vidarbha Cricket Association Stadium',
        'Nagpur',
        10
    ),
    'jsca_jamshedpur': makeStadium(
        'jsca_jamshedpur',
        'JSCA International Stadium',
        'Jamshedpur',
        9
    ),

    // ─── Tier 3 – Domestic / State Venues ───────────────────────────────────
    'holkar': makeStadium(
        'holkar',
        'Holkar Cricket Stadium',
        'Indore',
        8
    ),
    'sawai_mansingh': makeStadium(
        'sawai_mansingh',
        'Sawai Mansingh Stadium',
        'Jaipur',
        8
    ),
    'barabati': makeStadium(
        'barabati',
        'Barabati Stadium',
        'Cuttack',
        7
    ),
    'green_park': makeStadium(
        'green_park',
        'Green Park Stadium',
        'Kanpur',
        6
    ),
    'aca_vdca': makeStadium(
        'aca_vdca',
        'ACA-VDCA Cricket Stadium',
        'Visakhapatnam',
        6
    ),
    'hpca': makeStadium(
        'hpca',
        'HPCA Stadium',
        'Dharamshala',
        12
    ),
    'saurashtra': makeStadium(
        'saurashtra',
        'Saurashtra Cricket Association Stadium',
        'Rajkot',
        3
    ),
    'brabourne': makeStadium(
        'brabourne',
        'Brabourne Stadium',
        'Mumbai',
        6
    ),
    'dy_patil': makeStadium(
        'dy_patil',
        'DY Patil Sports Academy',
        'Navi Mumbai',
        6
    ),
    'sma_chennai': makeStadium(
        'sma_chennai',
        'Chidambaram College Ground (SMA)',
        'Chennai',
        4
    ),
    'nehru_pune': makeStadium(
        'nehru_pune',
        'Nehru Stadium',
        'Pune',
        5
    ),
    'lal_bahadur': makeStadium(
        'lal_bahadur',
        'Lal Bahadur Shastri Stadium',
        'Hyderabad',
        5
    ),
    'pt_jawaharlal': makeStadium(
        'pt_jawaharlal',
        'Jawaharlal Nehru Stadium',
        'Kochi',
        5
    ),
    'feroz_shah': makeStadium(
        'feroz_shah',
        'Feroz Shah Kotla Ground',
        'Delhi',
        6
    ),
    'moti_bagh': makeStadium(
        'moti_bagh',
        'Moti Bagh Palace Ground',
        'Vadodara',
        4
    ),
    'vidarbha': makeStadium(
        'vidarbha',
        'Vidarbha Cricket Association Ground',
        'Amravati',
        4
    ),
    'shaheed_singh': makeStadium(
        'shaheed_singh',
        'Shaheed Bhagat Singh Sports Complex',
        'Mohali',
        5
    ),
    'punjab_cricket': makeStadium(
        'punjab_cricket',
        'Punjab Cricket Association IS Bindra Stadium',
        'Mohali',
        8
    ),
    'himachal_pradesh': makeStadium(
        'himachal_pradesh',
        'Himachal Pradesh Cricket Association Ground',
        'Nadaun',
        5
    )
};

// BFS to find the nearest gate with busyness <= threshold
function findNearestLessCrowdedGate(stadiumId, startGateId, threshold = 6) {
    const stadium = stadiumsData[stadiumId];
    if (!stadium) return null;

    const queue = [{ id: startGateId, distance: 0 }];
    const visited = new Set([startGateId]);

    while (queue.length > 0) {
        const current = queue.shift();
        const gate = stadium.gates.find(g => g.id === current.id);

        if (gate && gate.busyness <= threshold && current.id !== startGateId) {
            return { gateId: current.id, distance: current.distance };
        }

        const neighbors = stadium.adjacency[current.id] || [];
        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push({ id: neighbor, distance: current.distance + 1 });
            }
        }
    }
    return null; // All gates are crowded
}

module.exports = {
    stadiumsData,
    findNearestLessCrowdedGate
};
