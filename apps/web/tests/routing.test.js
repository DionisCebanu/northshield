import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROUTES } from '../src/routes/paths.js';
import { getStorageStore } from '../src/hooks/storageStore.js';
import { DEFAULT_FILTERS, filterTransactions } from '../src/lib/filterTransactions.js';
import { accounts, transactions } from '../src/data/mockData.js';
const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');
const fakeStorage = initial => { const map = new Map(Object.entries(initial || {})); return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}; };
test('every named path has one registration and unknown URLs have fallback',()=>{
  const app=read('routes/AppRoutes.jsx'); const keys=[...app.matchAll(/<Route path=\{ROUTES\.(\w+)\}/g)].map(m=>m[1]);
  assert.equal(keys.length,Object.keys(ROUTES).length); assert.deepEqual(new Set(keys),new Set(Object.keys(ROUTES))); assert.equal(new Set(Object.values(ROUTES)).size,keys.length); assert.match(app,/<Route path="\*"/);
});
test('critical URLs are unchanged and corrected credit card target is registered',()=>{
  assert.equal(ROUTES.SEND_MONEY,'/fasttransfer/send');assert.equal(ROUTES.DASHBOARD,'/');assert.equal(ROUTES.CREDIT_CARD_DETAILS,'/credit-card/:id'); assert.match(read('pages/CreditCardPaymentPage.jsx'),/generatePath\(ROUTES.CREDIT_CARD_DETAILS/); assert.match(read('pages/TransferSuccessPage.jsx'),/<Navigate to=\{ROUTES.TRANSFER\} replace/);
});
test('malformed persisted account and transaction data do not replace seed data',()=>{
  const storage=fakeStorage({northshield_accounts:'null',northshield_transactions:'[{"id":"bad"}]'});
  const a=getStorageStore('northshield_accounts',accounts,()=>storage);const t=getStorageStore('northshield_transactions',transactions,()=>storage);assert.equal(a.getSnapshot(),accounts);assert.equal(t.getSnapshot(),transactions);assert.equal(storage.getItem('northshield_accounts'),'null');
});
test('consecutive balance updates use latest shared snapshot and notify subscribers',()=>{
  const storage=fakeStorage();const a=getStorageStore('test-balances',[{id:'a',balance:100},{id:'b',balance:20}],()=>storage);const b=getStorageStore('test-balances',[],()=>storage);let notices=0;const unsubscribe=b.subscribe(()=>notices++);a.set(prev=>prev.map(x=>x.id==='a'?{...x,balance:x.balance-10}:x));b.set(prev=>prev.map(x=>x.id==='b'?{...x,balance:x.balance+10}:x));assert.deepEqual(a.getSnapshot(),[{id:'a',balance:90},{id:'b',balance:30}]);assert.equal(notices,2);assert.deepEqual(JSON.parse(storage.getItem('test-balances')),a.getSnapshot());unsubscribe();
});
test('storage read failure does not crash application initialization',()=>{
  const store=getStorageStore('test-unavailable',[],()=>{throw Error('blocked')});assert.deepEqual(store.getSnapshot(),[]);
});
test('filter returning zero results stays empty; source is not mutated',()=>{
  const tx=[{id:'1',amount:10,type:'Income',date:'2026-01-01'},{id:'2',amount:-20,type:'Expense',date:'2026-01-02'}];assert.deepEqual(filterTransactions(tx,{...DEFAULT_FILTERS,minAmount:'1000'}),[]);assert.deepEqual(filterTransactions(tx,{...DEFAULT_FILTERS,types:['Expense']}),[tx[1]]);assert.equal(tx.length,2);
});
test('account and credit card filtering is derived, not render/effect state feedback',()=>{
  for(const file of ['AccountDetailsPage.jsx','CreditCardDetailsPage.jsx']){const source=read('pages/'+file);assert.match(source,/useMemo\(\(\) => filterTransactions/);assert.doesNotMatch(source,/setFilteredTransactions/);}assert.doesNotMatch(read('components/TransactionFilter.jsx'),/\buseEffect\b|\bonFilter\(/);
});
test('global transfer data is loaded synchronously from the shared store',()=>{assert.match(read('hooks/useGlobalTransfers.js'),/useLocalStorage\(STORAGE_KEY, \[\]\)/);assert.doesNotMatch(read('hooks/useGlobalTransfers.js'),/useEffect/);});
test('shared layout owns navigation, not individual pages',()=>{const layout=read('layouts/AppLayout.jsx');for(const component of ['Header','Footer','MobileBottomNav','Outlet'])assert.match(layout,new RegExp(`<${component} />`));for(const file of ['DashboardPage.jsx','FastTransferPage.jsx','SendMoneyPage.jsx'])assert.doesNotMatch(read('pages/'+file),/<(?:Header|Footer)\s*\/>/);});
