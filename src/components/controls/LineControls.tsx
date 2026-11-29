import { useState } from 'react';
import { ArrowDownToLine, Settings2 } from 'lucide-react';
import { useTwin } from '../../store/useTwin';

function save(name:string,content:string,type='text/csv'){
  const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([content],{type}));link.download=name;link.click();URL.revokeObjectURL(link.href);
}
function csv<T extends Record<string,unknown>>(rows:T[]){
  if(!rows.length)return '';
  const keys=Object.keys(rows[0]!);
  return [keys.join(','),...rows.map(row=>keys.map(key=>JSON.stringify(row[key]??'')).join(','))].join('\n');
}
export function LineControls(){
  const state=useTwin(),[machineId,setMachineId]=useState('cnc'),[fault,setFault]=useState(0);
  const machine=state.machines.find(item=>item.id===machineId)!;
  const faults=['Machine overheating','Excessive vibration','Conveyor jam','Motor failure','Defective product rate','Sensor communication failure'];
  return <section className="panel control-center"><div className="card-head"><div><span className="section-kicker">APPLICATION CONTROL LAYER</span><h2><Settings2 size={14}/> Process controls & data exports</h2></div><span className="unit">COMMANDS → PHYSICAL SIMULATOR</span></div>
    <div className="controls-grid"><div className="control-block"><b>Feedback & maintenance</b><button className={`toggle ${state.autoControl?'on':''}`} onClick={()=>state.dispatch('auto')}>Automatic feedback <strong>{state.autoControl?'ON':'OFF'}</strong></button><button className={`toggle ${state.preventive?'on':''}`} onClick={()=>state.dispatch('preventive')}>Preventive maintenance <strong>{state.preventive?'ON':'OFF'}</strong></button></div>
      <div className="control-block"><b>Process rates</b><label>Product arrival <strong>{state.arrivalRate.toFixed(2)} /s</strong><input aria-label="Product arrival rate" type="range" min="0.05" max="0.8" step="0.05" value={state.arrivalRate} onChange={e=>state.dispatch('rate',undefined,Number(e.target.value))}/></label><label>Conveyor speed <strong>{state.conveyorSpeed.toFixed(1)}×</strong><input aria-label="Conveyor speed" type="range" min="0.5" max="2" step="0.1" value={state.conveyorSpeed} onChange={e=>state.dispatch('conveyor',undefined,Number(e.target.value))}/></label><label>Machine operating speed <strong>{state.machineSpeed.toFixed(1)}×</strong><input aria-label="Machine operating speed" type="range" min="0.5" max="1.5" step="0.1" value={state.machineSpeed} onChange={e=>state.dispatch('machineSpeed',undefined,Number(e.target.value))}/></label></div>
      <div className="control-block"><b>Fault injection</b><select aria-label="Fault target" value={machineId} onChange={e=>setMachineId(e.target.value)}>{state.machines.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select><select aria-label="Fault type" value={fault} onChange={e=>setFault(Number(e.target.value))}>{faults.map((item,index)=><option key={item} value={index}>{item}</option>)}</select><button className="fault-button" onClick={()=>state.dispatch(machine.fault?'clear':'fault',machineId,machine.fault?undefined:fault)}>{machine.fault?'Clear active fault':'Inject selected fault'}</button></div>
      <div className="control-block exports"><b>Download data</b><button onClick={()=>save('twinforge-telemetry.csv',csv(state.telemetry))}><ArrowDownToLine size={13}/>Sensor telemetry CSV</button><button onClick={()=>save('twinforge-production.csv',csv(state.completed))}><ArrowDownToLine size={13}/>Production history CSV</button><button onClick={()=>save('twinforge-events.csv',csv(state.events))}><ArrowDownToLine size={13}/>Machine event logs CSV</button><button onClick={()=>save('twinforge-maintenance.csv',csv(state.events.filter(event=>event.message.toLowerCase().includes('service'))))}><ArrowDownToLine size={13}/>Maintenance history CSV</button><button onClick={()=>save('twinforge-settings.json',JSON.stringify({seed:state.seed,arrivalRate:state.arrivalRate,conveyorSpeed:state.conveyorSpeed,machineSpeed:state.machineSpeed,autoControl:state.autoControl,preventive:state.preventive},null,2),'application/json')}><ArrowDownToLine size={13}/>Settings JSON</button></div>
    </div></section>;
}
