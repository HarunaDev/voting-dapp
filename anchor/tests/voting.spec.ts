import * as anchor from '@coral-xyz/anchor';
import { Program } from '@coral-xyz/anchor';
import { Keypair, PublicKey } from '@solana/web3.js';
import IDL from '../target/idl/voting.json';
import { Voting } from '../target/types/voting'
import { BankrunProvider, startAnchor } from 'anchor-bankrun';

const votingAddress = new PublicKey('BNvLJmFQuPqqF7ZTSGv1qokTJFgL3yk18khequPNZmUP');

describe('Voting', () => {
    it('Initialize Poll ', async () => {
        const context = await startAnchor('', [{name: "voting", programId: votingAddress}], []);
        const provider = new BankrunProvider(context);

        // program object
        const votingProgram = new Program<Voting>( 
            IDL, 
            votingAddress, 
            provider
        );

        await votingProgram.methods.initializePoll(
            new anchor.BN(1),
            "What is your favorite star wars movie? ",
            new anchor.BN(0),
            new anchor.BN(182124680)
        ).rpc();
	
        const [pollAddress] = PublicKey.findProgramAddressSync(
            [new anchor.BN(1).toArrayLike(Buffer, 'le', 0)], votingAddress,
        )
    });
});