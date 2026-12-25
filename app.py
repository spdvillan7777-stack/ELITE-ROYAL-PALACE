from flask import Flask, render_template, request, jsonify
import sqlite3
import secrets
from flask import url_for
from pathlib import Path

app = Flask(__name__)
DB = Path(__file__).with_name('database.db')
MENU = [
 {'id':1,'name':'Paneer Tikka','price':320,'category':'Starters','model':'tikka'},
 {'id':2,'name':'Gobi 65','price':240,'category':'Starters','model':'corn'},
 {'id':3,'name':'Masala Vada','price':160,'category':'Starters','model':'corn'},
 {'id':4,'name':'Veg Samosa','price':140,'category':'Starters','model':'roll'},
 {'id':5,'name':'Tomato Soup','price':180,'category':'Soups','model':'soup'},
 {'id':6,'name':'Sweet Corn Soup','price':190,'category':'Soups','model':'cream'},
 {'id':7,'name':'South Indian Meals','price':280,'category':'Meals','model':'rice'},
 {'id':8,'name':'Mini Meals','price':220,'category':'Meals','model':'rice'},
 {'id':9,'name':'Veg Biryani','price':320,'category':'Rice','model':'rice'},
 {'id':10,'name':'Hyderabadi Paneer Biryani','price':390,'category':'Rice','model':'rice'},
 {'id':11,'name':'Curd Rice','price':160,'category':'Rice','model':'rice'},
 {'id':12,'name':'Lemon Rice','price':170,'category':'Rice','model':'rice'},
 {'id':13,'name':'Paneer Butter Masala','price':360,'category':'Curries','model':'curry'},
 {'id':14,'name':'Kadai Vegetable','price':310,'category':'Curries','model':'curry'},
 {'id':15,'name':'Dal Makhani','price':290,'category':'Curries','model':'dal'},
 {'id':16,'name':'Channa Masala','price':270,'category':'Curries','model':'dal'},
 {'id':17,'name':'Butter Naan','price':80,'category':'Breads','model':'naan'},
 {'id':18,'name':'Garlic Naan','price':95,'category':'Breads','model':'naan'},
 {'id':19,'name':'Masala Dosa','price':150,'category':'Tiffin','model':'naan'},
 {'id':20,'name':'Idli Sambar','price':100,'category':'Tiffin','model':'naan'},
 {'id':21,'name':'Gulab Jamun','price':160,'category':'Desserts','model':'jamun'},
 {'id':22,'name':'Payasam','price':140,'category':'Desserts','model':'mousse'},
 {'id':23,'name':'Filter Coffee','price':90,'category':'Drinks','model':'drink'},
 {'id':24,'name':'Mango Lassi','price':150,'category':'Drinks','model':'drink'},
 {'id':25,'name':'Chicken Dum Biryani','price':360,'category':'Biryani','model':'rice'},
 {'id':26,'name':'Chettinad Chicken Biryani','price':390,'category':'Biryani','model':'rice'},
 {'id':27,'name':'Mutton Biryani','price':450,'category':'Biryani','model':'rice'},
 {'id':28,'name':'Plain Parotta (2 pcs)','price':70,'category':'Breads','model':'naan'},
 {'id':29,'name':'Kothu Parotta','price':190,'category':'Tiffin','model':'rice'},
 {'id':30,'name':'Kal Dosa','price':110,'category':'Tiffin','model':'naan'},
 {'id':31,'name':'Ghee Roast Dosa','price':170,'category':'Tiffin','model':'naan'},
 {'id':32,'name':'Podi Idli','price':120,'category':'Tiffin','model':'naan'},
 {'id':33,'name':'Medhu Vada','price':90,'category':'Tiffin','model':'corn'},
 {'id':34,'name':'Ven Pongal','price':130,'category':'Tiffin','model':'rice'},
 {'id':35,'name':'Rava Dosa','price':145,'category':'Tiffin','model':'naan'},
 {'id':36,'name':'Chapati (2 pcs)','price':80,'category':'Breads','model':'naan'},
 {'id':37,'name':'Chicken 65','price':230,'category':'Starters','model':'tikka'},
 {'id':38,'name':'Pepper Chicken','price':280,'category':'Starters','model':'curry'},
 {'id':39,'name':'Fish Fry','price':260,'category':'Starters','model':'tikka'},
 {'id':40,'name':'Sambar Rice','price':160,'category':'Rice','model':'rice'},
 {'id':41,'name':'Rasam Rice','price':145,'category':'Rice','model':'rice'},
 {'id':42,'name':'Curd Vadai','price':130,'category':'Tiffin','model':'curry'},
 {'id':43,'name':'Mysore Pak','price':110,'category':'Desserts','model':'jamun'},
 {'id':44,'name':'Jigarthanda','price':160,'category':'Drinks','model':'drink'},
 {'id':45,'name':'Rose Milk','price':100,'category':'Drinks','model':'drink'}
]

def db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

with db() as conn:
    conn.execute('''CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY, name TEXT NOT NULL, day TEXT NOT NULL,
        slot TEXT NOT NULL, guests INTEGER NOT NULL, table_no INTEGER NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, total_bill INTEGER NOT NULL DEFAULT 0,
        UNIQUE(day, slot, table_no))''')
with db() as conn:
    columns = [row['name'] for row in conn.execute('PRAGMA table_info(bookings)').fetchall()]
    if 'floor_no' not in columns:
        conn.execute('ALTER TABLE bookings ADD COLUMN floor_no INTEGER NOT NULL DEFAULT 1')
    if 'created_at' not in columns:
        conn.execute("ALTER TABLE bookings ADD COLUMN created_at TEXT NOT NULL DEFAULT ''")
    if 'total_bill' not in columns:
        conn.execute('ALTER TABLE bookings ADD COLUMN total_bill INTEGER NOT NULL DEFAULT 0')

with db() as conn:
    columns = [row['name'] for row in conn.execute('PRAGMA table_info(bookings)')]
    if 'ticket_token' not in columns:
        conn.execute('ALTER TABLE bookings ADD COLUMN ticket_token TEXT')
    for row in conn.execute('SELECT id FROM bookings WHERE ticket_token IS NULL').fetchall():
        conn.execute('UPDATE bookings SET ticket_token=? WHERE id=?', (secrets.token_urlsafe(24), row['id']))
    conn.execute('CREATE UNIQUE INDEX IF NOT EXISTS booking_ticket_token ON bookings(ticket_token)')

@app.get('/booking/<token>')
def booking_ticket(token):
    with db() as conn:
        row = conn.execute('SELECT id, day, slot, guests, table_no, floor_no, total_bill FROM bookings WHERE ticket_token=?', (token,)).fetchone()
    if row is None:
        return 'Booking not found', 404
    return render_template('ticket.html', b=row)

with db() as conn:
    conn.execute("""CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY, table_no INTEGER NOT NULL, items TEXT NOT NULL,
        total INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'Received')""")

@app.get('/')
def home():
    return render_template('index.html', menu=MENU)

@app.get('/availability')
def availability():
    day, slot = request.args.get('day', ''), request.args.get('slot', '')
    try:
        floor_no = int(request.args.get('floor', '1'))
    except ValueError:
        return jsonify(error='Invalid floor'), 400
    with db() as conn:
        rows = conn.execute('SELECT table_no FROM bookings WHERE day=? AND slot=? AND floor_no=?', (day, slot, floor_no)).fetchall()
    return jsonify([r['table_no'] for r in rows])

@app.post('/book')
def book():
    data = request.get_json(silent=True) or {}
    name = str(data.get('name', '')).strip()[:80]
    day, slot = data.get('day', ''), data.get('slot', '')
    try:
        table, guests = int(data.get('table', 0)), int(data.get('guests', 0))
        floor_no = int(data.get('floor', 1))
        from datetime import date
        valid = date.fromisoformat(day) >= date.today()
    except (ValueError, TypeError):
        return jsonify(error='Invalid booking details'), 400
    if not name or not valid or slot not in ['09:00', '10:00', '12:00', '13:00', '15:00', '16:00', '18:00', '19:00', '20:00', '21:00'] or floor_no not in range(1, 6) or table not in range(1, 34) or not 1 <= guests <= 8 or (floor_no == 5 and table != 33) or (floor_no < 5 and table not in range((floor_no-1)*8+1, floor_no*8+1)):
        return jsonify(error='Check booking details'), 400
    try:
        with db() as conn:
            token = secrets.token_urlsafe(24)
            cur = conn.execute('INSERT INTO bookings(name,day,slot,guests,table_no,floor_no,ticket_token) VALUES(?,?,?,?,?,?,?)', (name, day, slot, guests, table, floor_no, token))
            booking_id = cur.lastrowid
    except sqlite3.IntegrityError:
        return jsonify(error='Table already booked for this slot'), 409
    return jsonify(id=booking_id, ticket_url=url_for('booking_ticket', token=token))

@app.post('/orders')
def place_order():
    data = request.get_json(silent=True) or {}
    try:
        table = int(data.get('table', 0))
        ids = data.get('items', [])
        if table not in range(1, 33) or not isinstance(ids, list) or not 1 <= len(ids) <= 50:
            raise ValueError()
        lookup = {m['id']: m for m in MENU}
        items = [lookup[int(i)] for i in ids]
    except (ValueError, TypeError, KeyError):
        return jsonify(error='Select a table and add dishes first.'), 400
    total = sum(i['price'] for i in items)
    with db() as conn:
        cur = conn.execute('INSERT INTO orders(table_no,items,total) VALUES(?,?,?)',
                           (table, ', '.join(i['name'] for i in items), total))
        oid = cur.lastrowid
        conn.execute('UPDATE bookings SET total_bill=total_bill+? WHERE id=(SELECT id FROM bookings WHERE table_no=? ORDER BY id DESC LIMIT 1)', (total, table))
    return jsonify(id=oid, total=total)

@app.get('/orders/<int:oid>')
def order_status(oid):
    with db() as conn:
        row = conn.execute('SELECT id,status FROM orders WHERE id=?', (oid,)).fetchone()
    return jsonify(dict(row)) if row else (jsonify(error='Order not found'), 404)

@app.get('/admin')
def admin():
    with db() as conn:
        orders = conn.execute('SELECT * FROM orders ORDER BY id DESC').fetchall()
        bookings = conn.execute('SELECT * FROM bookings ORDER BY day,slot').fetchall()
    booking_data = []
    from datetime import date, datetime
    for b in bookings:
        item = dict(b)
        try: item['weekday'] = date.fromisoformat(item['day']).strftime('%A')
        except ValueError: item['weekday'] = ''
        hour = int(item['slot'].split(':')[0])
        item['session'] = 'Morning' if hour < 12 else ('Afternoon' if hour < 17 else ('Evening' if hour < 20 else 'Night'))
        item['display_time'] = datetime.strptime(item['slot'], '%H:%M').strftime('%I:%M %p')
        booking_data.append(item)
    return render_template('admin.html', orders=orders, bookings=booking_data)

@app.post('/admin/status/<int:oid>')
def update_status(oid):
    status = request.form.get('status')
    if status not in ['Received', 'Preparing', 'Ready to serve']:
        return 'Invalid status', 400
    with db() as conn:
        conn.execute('UPDATE orders SET status=? WHERE id=?', (status, oid))
    from flask import redirect, url_for
    return redirect(url_for('admin'))

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
