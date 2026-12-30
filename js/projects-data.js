// Project content. Edit this file to add or change projects
const P=[
{t:'Probabilistic Framework for Crack Propagation',type:'hist',tags:['Python','NumPy','Monte Carlo','Statistics'],s:'A framework that shows how uncertainty in geometry and material properties changes crack growth and fatigue life in metallic specimens.',
 ov:'Real specimens never match their nominal dimensions and material values exactly. This framework models that variability with statistical distributions, runs 10,000 Monte Carlo simulations and reports how much crack growth and fatigue life can scatter.',
 flow:['Input variability','Statistical distributions','Monte Carlo, 10,000 samples','Sensitivity analysis','Failure probability and bounds'],
 feats:['Inputs modelled: specimen dimensions, yield strength, fracture toughness and Paris law constants C and m','Distributions derived from experimental and literature data','Sensitivity ranking that identifies the dominant source of variability','Outputs: failure probability and 95% confidence bounds'],
 chart:'hist',cap:'Illustrative scatter of fatigue life with 95% bounds',out:'The probabilistic outputs support reliability-based structural integrity assessment.'},
{t:'Unloading Compliance Method for Fracture Testing',type:'cmod',tags:['Python','NumPy','Pandas','Matplotlib','ASTM E1820'],s:'A Python tool that turns Load–CMOD test records into crack-length estimates using the ASTM E1820 methodology.',
 ov:'Unloading compliance analysis used to be a long manual calculation. This tool reads the Load–CMOD data, finds each unload and reload cycle, extracts the compliance points and estimates the crack length.',
 flow:['Load–CMOD data','Detect unload/reload cycles','Extract compliance points','Fit elastic slope','Estimate crack length'],
 feats:['Automatic data processing and cycle detection','Elastic slope fitting and pipe-compliance equations','Crack length estimation for each cycle','Manual calculations replaced by a repeatable workflow'],
 chart:'cmod',cap:'Illustrative Load–CMOD record with unloading cycles',out:'Compliance calculations were validated against published research, which improved accuracy and reliability and made results reproducible.'}];
