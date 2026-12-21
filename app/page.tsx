'use client';

import { useEffect, useState } from 'react';

type Entry = {

  id: string;

  date: string;

  app: string;

  kind: string;

  amount: number;

  note: string;

};

const today = () => new Date().toISOString().slice(0, 10);

const money = (n: number) =>

  new Intl.NumberFormat('pl-PL', {

    style: 'currency',

    currency: 'PLN'

  }).format(n);

export default function Home() {

  const [entries, setEntries] = useState<Entry[]>([]);

  const [date, setDate] = useState(today());

  const [app, setApp] = useState('Uber');

  const [kind, setKind] = useState('Доход');

  const [amount, setAmount] = useState('');

  const [note, setNote] = useState('');

  const [reserve, setReserve] = useState(20);

  const [goal, setGoal] = useState(5000);

  useEffect(() => {

    try {

      const d = JSON.parse(localStorage.getItem('courier-os-data') || '{}');

      setEntries(d.entries || []);

      setReserve(d.reserve ?? 20);

      setGoal(d.goal ?? 5000);

    } catch {}

  }, []);

  useEffect(() => {

    localStorage.setItem(

      'courier-os-data',

      JSON.stringify({ entries, reserve, goal })

    );

  }, [entries, reserve, goal]);

  const income = entries

    .filter(e => e.kind !== 'Расход')

    .reduce((s, e) => s + e.amount, 0);

  const costs = entries

    .filter(e => e.kind === 'Расход')

    .reduce((s, e) => s + e.amount, 0);

  const net = income - costs - income * reserve / 100;

  const add = () => {

    const v = Number(amount);

    if (!v || v < 0) return;

    setEntries([

      {

        id: crypto.randomUUID(),

        date,

        app,

        kind,

        amount: v,

        note

      },

      ...entries

    ]);

    setAmount('');

    setNote('');

  };

  return (

    <main style={{

      maxWidth: 850,

      margin: 'auto',

      padding: 20,

      color: '#edf1f7',

      background: '#0b0e13',

      minHeight: '100vh',

      fontFamily: 'Arial'

    }}>

      <h1>Courier <span style={{color:'#8cf0bd'}}>OS</span></h1>

      <p>Твой заработок. Под твоим контролем.</p>

      <section style={{

        background:'#15332b',

        padding:20,

        borderRadius:15,

        marginBottom:15

      }}>

        <small>ОСТАЁТСЯ ПОСЛЕ РЕЗЕРВА И РАСХОДОВ</small>

        <h1>{money(net)}</h1>

        <p>Предварительный резерв: {reserve}%</p>

      </section>

      <section style={{

        display:'flex',

        gap:10,

        flexWrap:'wrap',

        marginBottom:20

      }}>

        <div style={{background:'#151c26',padding:15,borderRadius:12,flex:1}}>

          <small>ЗАРАБОТАНО</small>

          <h2>{money(income)}</h2>

        </div>

        <div style={{background:'#151c26',padding:15,borderRadius:12,flex:1}}>

          <small>РАСХОДЫ</small>

          <h2>{money(costs)}</h2>

        </div>

      </section>

      <section style={{

        background:'#151c26',

        padding:20,

        borderRadius:15,

        marginBottom:15

      }}>

        <h2>Добавить операцию</h2>

        <p>Дата</p>

        <input type="date" value={date}

          onChange={e=>setDate(e.target.value)} />

        <p>Сервис</p>

        <select value={app} onChange={e=>setApp(e.target.value)}>

          <option>Uber</option>

          <option>Glovo</option>

          <option>Wolt</option>

          <option>Другое</option>

        </select>

        <p>Тип операции</p>

        <select value={kind} onChange={e=>setKind(e.target.value)}>

          <option>Доход</option>

          <option>Чаевые</option>

          <option>Бонус</option>

          <option>Расход</option>

        </select>

        <p>Сумма, zł</p>

        <input type="number" placeholder="0.00"

          value={amount}

          onChange={e=>setAmount(e.target.value)} />

        <p>Комментарий</p>

        <input placeholder="Например: аренда велосипеда"

          value={note}

          onChange={e=>setNote(e.target.value)} />

        <p>

          <button onClick={add}>Добавить запись</button>

        </p>

      </section>

      <section style={{

        background:'#151c26',

        padding:20,

        borderRadius:15

      }}>

        <h2>Настройки</h2>

        <p>Резерв: {reserve}%</p>

        <input type="range" min="0" max="50"

          value={reserve}

          onChange={e=>setReserve(Number(e.target.value))} />

        <p>Цель накоплений, zł</p>

        <input type="number" value={goal}

          onChange={e=>setGoal(Number(e.target.value))} />

        <h2>История операций</h2>

        {entries.map(e=>(

          <div key={e.id} style={{

            borderTop:'1px solid #344253',

            padding:12

          }}>

            <b>{e.app} · {e.kind}</b>

            <p>{e.date} {e.note}</p>

            <strong>{e.kind==='Расход'?'−':'+'}{money(e.amount)}</strong>

            <button onClick={()=>

              setEntries(entries.filter(x=>x.id!==e.id))

            }>Удалить</button>

          </div>

        ))}

      </section>

      <p style={{color:'#91a0b1',fontSize:12}}>

        Courier OS MVP · Данные хранятся в браузере.

      </p>

    </main>

  );

}
